// Polyfill for Date and Time Media Queries: https://arronei.github.io/CSS-Additions/date-media-queries/spec/
//
// Rewrites @media rules in the page's style sheets. Each date feature and calendar() is evaluated here and replaced
// with a condition the browser already understands, so the browser still handles and/or/not, width, and everything
// else. Needs Temporal. Other polyfills add features and functions with DateMediaQueries.extend(), as the one for
// Moon Phase, Season, and Holiday Media Queries does.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (typeof Temporal === 'undefined') {
    console.warn('date-media-queries: this browser has no Temporal, so the polyfill does nothing.');
    return;
  }
  if (matchMedia('(date)').matches) return; // Supported natively.

  const TRUE = '(min-width: 0px)';
  const FALSE = '(not (min-width: 0px))';
  const UNKNOWN = '(x-date-unknown)'; // An unknown feature: the browser applies the spec's three-valued logic.

  const WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  // Discrete features and functions that other polyfills add: name -> (ident, now) => true, false, or undefined for
  // a value the feature doesn't have, and name -> (args, now) => a media condition.
  const extraFeatures = new Map();
  const extraFunctions = new Map();
  let FEATURE;
  let MIGHT_USE;
  let CALL;
  function names() {
    const features = ['date', 'time', 'weekday', 'month', 'day', ...extraFeatures.keys()].join('|');
    const functions = ['calendar', ...extraFunctions.keys()].join('|');
    FEATURE = new RegExp(`^(min-|max-)?(${features})$`, 'i');
    MIGHT_USE = new RegExp(`\\b(${features}|${functions})\\b`, 'i');
    CALL = new RegExp(`\\b(${functions})\\(`, 'gi');
  }
  names();

  // Rewriting media text.

  function substitute(text, calendar, now) {
    // calendar() and added functions first, because they contain parentheses of their own.
    const call = new RegExp(CALL.source, 'gi');
    let out = '';
    let last = 0;
    for (let match; (match = call.exec(text)); ) {
      const open = match.index + match[0].length - 1;
      const close = closingParen(text, open);
      if (close < 0) break;
      const args = text.slice(open + 1, close);
      const name = match[1].toLowerCase();
      out += text.slice(last, match.index) +
        (name === 'calendar' ? calendarFunction(args, now) : extraFunctions.get(name)(args, now));
      last = call.lastIndex = close + 1;
    }
    text = out + text.slice(last);
    // Then every innermost parenthesized group that is one of this spec's features.
    return text.replace(/\((?:[^()"']|"[^"]*"|'[^']*')*\)/g, (group) => feature(group.slice(1, -1), calendar, now) ?? group);
  }

  function closingParen(text, open) {
    let depth = 0;
    for (let i = open; i < text.length; i++) {
      const c = text[i];
      if (c === '"' || c === "'") i = text.indexOf(c, i + 1);
      else if (c === '(') depth++;
      else if (c === ')' && --depth === 0) return i;
      if (i < 0) return -1;
    }
    return -1;
  }

  // 6.1 calendar(name, condition)
  function calendarFunction(args, now) {
    const match = /^\s*([\w-]+)\s*,([\s\S]*)$/.exec(args);
    if (!match) return UNKNOWN;
    let calendar;
    try {
      calendar = Temporal.PlainDate.from('2000-01-01').withCalendar(match[1].toLowerCase()).calendarId;
    } catch {
      return UNKNOWN;
    }
    const condition = substitute(match[2], calendar, now);
    if (matchMedia(condition).media === 'not all') return UNKNOWN; // Not a media condition, so no calendar().
    return `(${condition})`;
  }

  // One feature in parentheses: boolean, plain, or range context. Returns undefined when it isn't ours.
  function feature(inner, calendar, now) {
    const tokens = inner.match(/"[^"]*"|'[^']*'|[<>]=?|[=:]|[^\s<>=:"']+/g) ?? [];
    const at = tokens.findIndex((t) => FEATURE.test(t));
    if (at < 0) return undefined;
    const [, prefix = '', name] = FEATURE.exec(tokens[at]);
    const discrete = extraFeatures.has(name.toLowerCase());
    const test = (op, value) => {
      const c = compare(name.toLowerCase(), value, calendar, now);
      if (c === undefined) return undefined;
      return { '<': c < 0, '<=': c <= 0, '>': c > 0, '>=': c >= 0, '=': c === 0 }[op];
    };
    const flip = { '<': '>', '<=': '>=', '>': '<', '>=': '<=', '=': '=' };
    const isOp = (t) => t in flip;
    let result;
    if (tokens.length === 1) {
      result = prefix ? undefined : true;
    } else if (tokens.length === 3 && at === 0 && tokens[1] === ':') {
      if (!(prefix && discrete)) result = test({ '': '=', 'min-': '>=', 'max-': '<=' }[prefix.toLowerCase()], tokens[2]);
    } else if (prefix || discrete) {
      result = undefined; // Range context is only for range features, without a prefix.
    } else if (tokens.length === 3 && at === 0 && isOp(tokens[1])) {
      result = test(tokens[1], tokens[2]);
    } else if (tokens.length === 3 && at === 2 && isOp(tokens[1])) {
      result = test(flip[tokens[1]], tokens[0]);
    } else if (tokens.length === 5 && at === 2 && tokens[1][0] === tokens[3][0] && /^[<>]/.test(tokens[1])) {
      const low = test(flip[tokens[1]], tokens[0]);
      const high = test(tokens[3], tokens[4]);
      // 5.1.1 A range of month-days or of times whose lower bound is after its upper bound wraps around.
      const [from, to] = tokens[1][0] === '<' ? [tokens[0], tokens[4]] : [tokens[4], tokens[0]];
      const wraps = low !== undefined && high !== undefined && after(name.toLowerCase(), from, to);
      result = low === undefined || high === undefined ? undefined : wraps ? low || high : low && high;
    }
    return result === undefined ? UNKNOWN : result ? TRUE : FALSE;
  }

  // The current value of a feature compared with a value token: -1, 0, 1, or undefined for an invalid value.
  function compare(name, token, calendar, now) {
    const string = /^["']/.test(token) ? token.slice(1, -1) : undefined;
    const ident = string === undefined ? token.toLowerCase() : undefined;
    try {
      switch (name) {
        case 'date': return string === undefined ? undefined : compareDate(now, parseDate(string));
        case 'time': return string === undefined ? undefined : compareTime(now, string);
        case 'weekday': return WEEKDAYS.includes(ident) ? Math.sign(now.dayOfWeek - WEEKDAYS.indexOf(ident) - 1) : undefined;
        case 'month': return compareMonth(now.withCalendar(calendar).monthCode, ident);
        case 'day': return /^\d+$/.test(ident) && +ident >= 1 ? Math.sign(now.withCalendar(calendar).day - ident) : undefined;
        default: {
          const matches = ident === undefined ? undefined : extraFeatures.get(name)(ident, now);
          return matches === undefined ? undefined : +!matches;
        }
      }
    } catch {
      return undefined; // Temporal rejected the string.
    }
  }

  // Whether the value token `from` is after `to`, for two month-days of `date` or two times. False for anything else.
  function after(name, from, to) {
    if (!/^["']/.test(from) || !/^["']/.test(to)) return false;
    try {
      if (name === 'time') {
        const time = (s) => Temporal.PlainTime.from(/^[Tt]/.test(s) ? s : `T${s}`);
        return Temporal.PlainTime.compare(time(from.slice(1, -1)), time(to.slice(1, -1))) > 0;
      }
      if (name !== 'date') return false;
      const [a, b] = [from, to].map((s) => parseDate(s.slice(1, -1)).monthDay);
      return !!a && !!b && a.monthCode + String(a.day).padStart(2, '0') > b.monthCode + String(b.day).padStart(2, '0');
    } catch {
      return false;
    }
  }

  // 4.1 Parse a date string.
  function parseDate(s) {
    const head = s.split('[')[0];
    const hasTime = /[Tt ]/.test(head);
    if (/\[!?[^=\]]+\]/.test(s)) return { instant: Temporal.ZonedDateTime.from(s).toInstant() };
    if (hasTime && /[Tt ].*[Zz+-]/.test(head)) return { instant: Temporal.Instant.from(s) };
    if (hasTime) return { dateTime: Temporal.PlainDateTime.from(s) };
    try {
      return { date: Temporal.PlainDate.from(s) };
    } catch {
      return { monthDay: Temporal.PlainMonthDay.from(s) };
    }
  }

  // 4.1 Compare the current date with a parsed date string.
  function compareDate(now, v) {
    if (v.instant) return Temporal.Instant.compare(now.toInstant(), v.instant);
    if (v.dateTime) return Temporal.PlainDateTime.compare(now.toPlainDateTime(), v.dateTime);
    if (v.date) return Temporal.PlainDate.compare(now.toPlainDate(), v.date);
    const month = +v.monthDay.monthCode.slice(1);
    return Math.sign((now.month - month) * 100 + now.day - v.monthDay.day);
  }

  // 4.2 Parse a time string, then compare.
  function compareTime(now, s) {
    if (!/^[Tt]?\d\d(?:(:?)\d\d(?:\1\d\d(?:[.,]\d{1,9})?)?)?$/.test(s)) return undefined;
    return Temporal.PlainTime.compare(now.toPlainTime(), Temporal.PlainTime.from(/^[Tt]/.test(s) ? s : `T${s}`));
  }

  // 5.4 month: an integer or a month code, compared as month codes.
  function compareMonth(current, ident) {
    let code;
    if (/^\d+$/.test(ident) && +ident >= 1 && +ident <= 99) code = `M${ident.padStart(2, '0').slice(-2)}`;
    else if (/^m(00l|0[1-9]l?|[1-9]\dl?)$/.test(ident)) code = ident.toUpperCase();
    else return undefined;
    return current < code ? -1 : current > code ? 1 : 0;
  }

  // Applying it to the page.

  const written = new WeakMap(); // CSSMediaRule -> { original, raw: what we set, text: what the browser kept }
  let pinned = null;

  const currentInstant = () =>
    pinned ?? Temporal.Now.zonedDateTimeISO().round({ smallestUnit: 'second', roundingMode: 'trunc' });

  function update(now = currentInstant()) {
    for (const sheet of document.styleSheets) visit(sheet, now);
  }

  // TODO: arronei: walks every rule on every tick. Cache the date rules and watch for new style sheets if a page with
  // thousands of rules shows the cost.
  function visit(parent, now) {
    let rules;
    try {
      rules = parent.cssRules;
    } catch {
      return; // A cross-origin style sheet can't be read.
    }
    for (const rule of rules ?? []) {
      if (rule instanceof CSSMediaRule) {
        let state = written.get(rule);
        if (state && rule.media.mediaText !== state.text) state = null; // Changed by script since we wrote it.
        const original = state?.original ?? rule.media.mediaText;
        if (MIGHT_USE.test(original)) {
          const raw = substitute(original, 'iso8601', now);
          if (raw !== state?.raw) {
            rule.media.mediaText = raw;
            written.set(rule, { original, raw, text: rule.media.mediaText });
          }
        }
      }
      if (rule.cssRules) visit(rule, now);
      if (rule.styleSheet) visit(rule.styleSheet, now);
    }
  }

  function tick() {
    update();
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }

  window.DateMediaQueries = {
    // The media text that the polyfill would give the browser for `mediaText` at `now`, a Temporal.ZonedDateTime.
    evaluate: (mediaText, now) => substitute(mediaText, 'iso8601', now),
    // Re-evaluate the page's style sheets now.
    update,
    // Pretend the current date and time is `now` (a Temporal.ZonedDateTime), or pass null to use the clock again.
    pretend(now) {
      pinned = now;
      update();
    },
    // Adds discrete features and functions. `add` is called with what it needs to write conditions, and returns
    // { features: { name: (ident, now) => boolean | undefined }, functions: { name: (args, now) => condition } }.
    extend(add) {
      const { features = {}, functions = {} } = add({ TRUE, FALSE, UNKNOWN, substitute });
      for (const [name, test] of Object.entries(features)) extraFeatures.set(name, test);
      for (const [name, evaluate] of Object.entries(functions)) extraFunctions.set(name, evaluate);
      names();
      update();
    },
  };

  tick();
  addEventListener('DOMContentLoaded', () => update());
  addEventListener('load', () => update());
})();
