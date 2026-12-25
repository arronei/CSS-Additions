// Polyfill for External Queries: https://arronei.github.io/CSS-Additions/external-queries/spec/
//
// Browsers drop @api, @script, @param, and @param-error, so this script reads the text of the page's <style> elements and
// same-origin or CORS <link> style sheets, and rewrites it:
//   @api and @script rules     -> removed; their names, URLs, and modifiers are kept here.
//   @param and @param-error preludes -> @media rules this script turns on ('all') and off ('not all') as answers arrive.
//   param(--name, …) in if()   -> style(--xq-N: true), with --xq-N set on :root while the answer is true.
// Load it in <head>, before the style sheets, so it can hold the first paint for `block` sources.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (document.externalQueries) return; // Supported natively.

  const MIGHT_USE = /@(api|script|param|error)\b|\bparam\(/i;
  // [query block period, query swap period] in milliseconds, for each <query-display> keyword.
  const PERIODS = { block: [3000, Infinity], swap: [100, Infinity], fallback: [100, 3000], optional: [100, 100] };
  const ERROR_KINDS = ['unavailable', 'invalid', 'timeout'];
  const REFERRER_POLICIES = ['no-referrer', 'no-referrer-when-downgrade', 'same-origin', 'origin', 'strict-origin',
    'origin-when-cross-origin', 'strict-origin-when-cross-origin', 'unsafe-url'];

  let nextId = 1;
  const sheets = new Map(); // <style> or <link> -> { decls, blocks, ifs, base, sameOrigin, style }
  const tests = new Map(); // `${kind} ${url} ${values}` -> Test
  const modules = new Map(); // module URL -> { promise, controller, tests: Set }

  // ---------------------------------------------------------------------------------------------------------------
  // Reading style sheet text

  // Decodes the escapes in a string or URL, as CSS Syntax's "consume an escaped code point" does: \ and one to six hex
  // digits is that code point, and one whitespace after them is dropped; \ and a newline is dropped, as a string's
  // line continuation; \ and any other character is that character.
  const decodeEscapes = (text) => text.replace(/\\(?:([\da-f]{1,6})(?:\r\n|[ \t\n\r\f])?|(\r\n|[\n\r\f])|([\s\S]))/gi,
    (_, hex, newline, char) => {
      if (newline) return '';
      if (char !== undefined) return char;
      const code = parseInt(hex, 16);
      return code === 0 || (code >= 0xd800 && code <= 0xdfff) || code > 0x10ffff ? '\ufffd' : String.fromCodePoint(code);
    });

  // Skips a comment or a string starting at i, and returns the index after it, or i if there is none.
  function skip(text, i) {
    if (text[i] === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      return end < 0 ? text.length : end + 2;
    }
    if (text[i] === '"' || text[i] === "'") {
      for (let j = i + 1; j < text.length; j++) {
        if (text[j] === '\\') j++;
        else if (text[j] === text[i] || text[j] === '\n') return j + 1;
      }
      return text.length;
    }
    return i;
  }

  // The index of the `{`, `;`, or `}` that ends an at-rule prelude, or of the `)` that closes a function.
  function endOf(text, i, closers) {
    let depth = 0;
    while (i < text.length) {
      const after = skip(text, i);
      if (after !== i) {
        i = after;
        continue;
      }
      const c = text[i];
      if (c === '(') depth++;
      else if (c === ')' && depth-- === 0 && closers === ')') return i;
      else if (depth === 0 && closers.includes(c)) return i;
      i++;
    }
    return text.length;
  }

  // Rewrites one style sheet's text. Returns the new text and what it found.
  function transform(text, base) {
    const decls = [];
    const blocks = [];
    const ifs = [];
    const out = [];
    const stack = []; // The blocks around the scanner: { at, prelude } or { style: true }.
    let opener = null; // The at-rule whose block the next `{` opens.
    let copied = 0;
    let i = 0;
    while (i < text.length) {
      const after = skip(text, i);
      if (after !== i) {
        i = after;
        continue;
      }
      const c = text[i];
      if (c === '{') {
        stack.push(opener ?? { style: true });
        opener = null;
        i++;
      } else if (c === '}') {
        stack.pop();
        i++;
      } else if (c === ';') {
        opener = null;
        i++;
      } else if (c === '@') {
        const name = /^@([\w-]+)/.exec(text.slice(i, i + 64))?.[1].toLowerCase() ?? '';
        const start = i + 1 + name.length;
        const end = endOf(text, start, '{;}');
        const prelude = text.slice(start, end);
        if ((name === 'api' || name === 'script') && text[end] === ';') {
          // Valid at the top level and in conditional group rules; inside a style rule it is ignored.
          if (!stack.some((b) => b.style)) {
            const conditions = stack.filter((b) => b.at === 'media' || b.at === 'supports');
            decls.push({ kind: name, ...parseSource(prelude, name, base), conditions });
          }
          out.push(text.slice(copied, i));
          copied = i = end + 1;
        } else if ((name === 'param' || name === 'param-error') && text[end] === '{') {
          const id = nextId++;
          const kind = name === 'param' ? 'param' : 'error';
          blocks.push({ id, kind, condition: parseCondition(prelude, kind) });
          out.push(text.slice(copied, i), `@media (max-width: -${id}px) `);
          copied = i = end;
          opener = { at: name };
        } else {
          opener = { at: name, prelude: prelude.trim() };
          i = end;
        }
      } else if (text.slice(i, i + 6).toLowerCase() === 'param(' && !/[\w-]/.test(text[i - 1] ?? '')) {
        const close = endOf(text, i + 6, ')');
        const id = nextId++;
        const test = parseCondition(`(${text.slice(i + 6, close)})`, 'param');
        ifs.push({ id, test: test?.type === 'test' ? test : null });
        out.push(text.slice(copied, i), `style(--xq-${id}: true)`);
        copied = i = close + 1;
      } else {
        i++;
      }
    }
    out.push(text.slice(copied));
    return { text: out.join(''), decls, blocks, ifs };
  }

  // `--name url("…" modifiers) display` or `--name "…" display`. Returns { name, url, …modifiers } or { invalid }.
  function parseSource(prelude, kind, base) {
    const m = /^\s*(--[\w-]+)\s+(?:url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^\s"')]+))(.*?)\)|"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')\s*(block|swap|fallback|optional)?\s*$/is
      .exec(prelude);
    if (!m) return { invalid: true };
    const [, name, d, s, bare, modifiers = '', d2, s2, display = 'swap'] = m;
    if (bare !== undefined && modifiers.trim()) return { invalid: true }; // Modifiers need url("…").
    const source = { name, url: new URL(decodeEscapes(d ?? s ?? bare ?? d2 ?? s2), base).href,
      display: display.toLowerCase(), timeout: 0, credentials: 'same-origin', referrerPolicy: '', integrity: '' };
    const seen = new Set();
    const rest = modifiers.replace(/([a-z-]+)\(\s*("[^"]*"|'[^']*'|[^)\s]*)\s*\)/gi, (all, fn, arg) => {
      fn = fn.toLowerCase();
      const value = arg.replace(/^["']|["']$/g, '');
      if (seen.has(fn)) source.invalid = true;
      seen.add(fn);
      if (fn === 'timeout' && /^[\d.]+m?s$/i.test(value) && parseFloat(value) > 0) {
        source.timeout = parseFloat(value) * (/ms$/i.test(value) ? 1 : 1000);
      } else if (fn === 'cross-origin' && /^(anonymous|use-credentials)$/i.test(value)) {
        source.credentials = value.toLowerCase() === 'use-credentials' ? 'include' : 'same-origin';
      } else if (fn === 'referrer-policy' && REFERRER_POLICIES.includes(value.toLowerCase())) {
        source.referrerPolicy = value.toLowerCase();
      } else if (fn === 'integrity' && kind === 'script' && /^["']/.test(arg)) {
        source.integrity = value;
      } else {
        source.invalid = true;
      }
      return '';
    });
    if (rest.trim()) source.invalid = true;
    return source;
  }

  // Parses a <param-condition> or <error-condition> into { type: 'not' | 'and' | 'or', args } | { type: 'test', name,
  // values } | { type: 'unknown' }. Returns null when the prelude is invalid, so the rule never applies.
  function parseCondition(prelude, kind) {
    const tokens = [];
    const re = /\s*(?:([(),])|("(?:[^"\\]|\\[\s\S])*"|'(?:[^'\\]|\\[\s\S])*')|([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?![\w%.-])|(--[\w-]+)|([a-z][\w-]*)|(\S))/giy;
    let m;
    while (re.lastIndex < prelude.length && (m = re.exec(prelude))) {
      if (m[1]) tokens.push({ t: m[1] });
      else if (m[2]) tokens.push({ t: 'value', v: decodeEscapes(m[2].slice(1, -1)) });
      else if (m[3]) tokens.push({ t: 'value', v: Number(m[3]), number: true });
      else if (m[4]) tokens.push({ t: 'dashed', v: m[4] });
      else if (m[5]) tokens.push({ t: 'ident', v: m[5].toLowerCase() });
      else if (m[6]) tokens.push({ t: 'other' });
    }
    let p = 0;
    const peek = () => tokens[p] ?? {};
    const word = (w) => peek().t === 'ident' && peek().v === w && ++p;

    function condition() {
      if (word('not')) return { type: 'not', args: [inParens()] };
      const args = [inParens()];
      const op = peek().t === 'ident' && (peek().v === 'and' || peek().v === 'or') ? peek().v : null;
      while (op && word(op)) args.push(inParens());
      if (peek().t === 'ident' && (peek().v === 'and' || peek().v === 'or')) throw 0; // Mixed and/or.
      return op ? { type: op, args } : args[0];
    }

    function inParens() {
      if (peek().t === 'ident' && tokens[p + 1]?.t === '(') { // A function: <general-enclosed>.
        p++;
        enclosed();
        return { type: 'unknown' };
      }
      if (peek().t !== '(') throw 0;
      const open = p++;
      if (peek().t === 'dashed') {
        const test = { type: 'test', name: tokens[p++].v, values: [] };
        while (peek().t === ',') {
          p++;
          const v = tokens[p++] ?? {};
          if (kind === 'param' && v.t === 'value') test.values.push(v.v);
          else if (kind === 'error' && v.t === 'value' && v.number && Number.isInteger(v.v) && v.v >= 100 && v.v <= 599) {
            test.values.push(String(v.v));
          } else if (kind === 'error' && v.t === 'ident' && ERROR_KINDS.includes(v.v)) test.values.push(v.v);
          else return (p = open), enclosed(), { type: 'unknown' };
        }
        if (peek().t === ')') return p++, test;
        return (p = open), enclosed(), { type: 'unknown' };
      }
      if (peek().t === '(' || (peek().t === 'ident' && peek().v === 'not')) {
        const save = p;
        try {
          const inner = condition();
          if (peek().t === ')') return p++, inner;
        } catch {
          // Not a condition: <general-enclosed>.
        }
        p = save;
      }
      p = open;
      enclosed();
      return { type: 'unknown' };
    }

    // Skips a balanced ( … ).
    function enclosed() {
      let depth = 0;
      do {
        const t = tokens[p++]?.t;
        if (t === '(') depth++;
        else if (t === ')') depth--;
        else if (t === undefined) throw 0;
      } while (depth > 0);
    }

    try {
      const result = condition();
      return p === tokens.length ? result : null;
    } catch {
      return null;
    }
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Sources and tests

  const all = (key) => [...sheets.values()].flatMap((s) => s[key]);

  // The declaration a name refers to: the last one, in document order, whose conditional group rules are true.
  function resolve(name) {
    const decls = [...sheets.keys()]
      .filter((el) => el.isConnected)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      .flatMap((el) => sheets.get(el).decls);
    return decls.findLast((d) => d.name === name && !d.invalid && d.conditions.every((c) =>
      c.at === 'media' ? matchMedia(c.prelude).matches : CSS.supports(c.prelude)));
  }

  // One question asked of one source, shared by every name that refers to the source.
  class Test {
    constructor(decl, values) {
      this.decl = decl; // The declaration through which it was first asked: its modifiers are used.
      this.name = decl.name;
      this.values = Object.freeze([...values]);
      this.state = 'pending';
      this.error = null;
      this.abandoned = false;
      this.asked = false; // Ever asked: asked once per document, and what @param-error looks at.
      this.needed = false; // A rule in a connected style sheet asks it now. Recomputed by apply().
      this.reported = 'unasked';
      this.views = new Map(); // name -> the ExternalQuery that get() returns for that name
      this.answered = new Promise((resolve, reject) => Object.assign(this, { resolve, reject }));
      this.answered.catch(() => {});
    }

    get status() {
      if (!this.needed) return 'unasked';
      return this.abandoned ? 'abandoned' : this.state;
    }
  }

  // What document.externalQueries.get() returns: one for each name, values, and test, reporting the test's state.
  class ExternalQuery extends EventTarget {
    #test;
    constructor(name, test) {
      super();
      this.#test = test;
      this.name = name;
      this.values = test.values;
      this.onchange = null;
    }

    get status() {
      return this.#test.status;
    }

    get error() {
      return this.#test.error;
    }

    get answered() {
      return this.#test.answered;
    }
  }

  function testFor(name, values) {
    const decl = resolve(name);
    if (!decl) return null;
    const key = `${decl.kind} ${decl.url} ${JSON.stringify(values)}`;
    if (!tests.has(key)) tests.set(key, new Test(decl, values));
    return tests.get(key);
  }

  // Three-valued: true, false, or null for unknown.
  function evaluate(node, kind) {
    if (!node) return null;
    switch (node.type) {
      case 'not': {
        const v = evaluate(node.args[0], kind);
        return v === null ? null : !v;
      }
      case 'and': {
        const vs = node.args.map((a) => evaluate(a, kind));
        return vs.includes(false) ? false : vs.includes(null) ? null : true;
      }
      case 'or': {
        const vs = node.args.map((a) => evaluate(a, kind));
        return vs.includes(true) ? true : vs.includes(null) ? null : false;
      }
      case 'test':
        return kind === 'param' ? paramTest(node) : errorTest(node);
      default:
        return null;
    }
  }

  function paramTest({ name, values }) {
    const test = testFor(name, values);
    if (!test || test.abandoned || (test.state !== 'true' && test.state !== 'false')) return null;
    return test.state === 'true';
  }

  function errorTest({ name, values }) {
    const decl = resolve(name);
    if (!decl) return null;
    const asked = [...tests.values()].filter((t) => t.asked && t.decl.kind === decl.kind && t.decl.url === decl.url);
    const matches = (t) => t.state === 'error' && !t.abandoned && (!values.length || values.includes(t.error));
    if (asked.some(matches)) return true;
    return asked.some((t) => t.state === 'pending' || t.abandoned) ? null : false;
  }

  // Every param test in a condition tree.
  const paramTests = (node) => (!node ? [] : node.type === 'test' ? [node] : (node.args ?? []).flatMap(paramTests));

  // ---------------------------------------------------------------------------------------------------------------
  // Asking

  let holding = 0;
  const hold = document.createElement('style');
  hold.textContent = ':root { visibility: hidden !important; }';

  // Rendering waits for a test first needed by a render-blocking style sheet, for its query block period at most.
  function holdRendering(test, ms) {
    if (!holding++) document.head?.prepend(hold);
    const release = () => {
      if (test.holding) {
        test.holding = false;
        if (!--holding) hold.remove();
      }
    };
    test.holding = true;
    test.release = release;
    setTimeout(release, ms);
  }

  function ask(test, renderBlocking) {
    test.asked = true;
    const { display, timeout, kind } = test.decl;
    const [block, swap] = PERIODS[display];
    if (renderBlocking) holdRendering(test, block);
    if (swap !== Infinity) {
      setTimeout(() => {
        if (test.state !== 'pending') return;
        test.abandoned = true;
        test.reject(new DOMException(`${test.name} was abandoned`, 'AbortError'));
        changed();
      }, swap);
    }
    if (kind === 'api') askApi(test, timeout);
    else askScript(test, timeout, true);
  }

  // `pending` stays pending; anything else is the test's answer. Answers to an abandoned test are ignored.
  function settle(test, state, error = null) {
    if (test.abandoned) return;
    const first = test.state === 'pending';
    test.flips = !first && test.state !== state ? (test.flips ?? 0) + 1 : 0;
    test.state = state;
    test.error = error;
    if (first) {
      if (state === 'error') test.reject(new DOMException(`${test.name}: ${error}`, 'NetworkError'));
      else test.resolve(state === 'true');
      test.release?.();
    }
    changed();
  }

  async function askApi(test, timeout) {
    const { decl, values } = test;
    if (!isSecureContext) return settle(test, 'error', 'unavailable');
    const url = new URL(decl.url);
    if (values.length) {
      const param = values.map((v) => encodeURIComponent(String(v))).join(',');
      url.search += (url.search.length > 1 ? '&' : '') + `param=${param}`;
    }
    const controller = new AbortController();
    if (timeout) {
      setTimeout(() => {
        if (test.state !== 'pending') return;
        controller.abort();
        settle(test, 'error', 'timeout');
      }, timeout);
    }
    let response;
    try {
      response = await fetch(url, {
        mode: 'cors', credentials: decl.credentials, referrerPolicy: decl.referrerPolicy || undefined,
        referrer: decl.referrer, headers: { Accept: 'application/external-query+json' }, signal: controller.signal,
      });
    } catch {
      if (!controller.signal.aborted) settle(test, 'error', 'unavailable');
      return;
    }
    if (!response.ok) return settle(test, 'error', String(response.status));
    const type = response.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
    let body;
    try {
      body = await response.json();
    } catch {
      // Not JSON: invalid, below.
    }
    if (test.state !== 'pending') return; // Timed out while reading the body.
    if (type !== 'application/external-query+json' || typeof body?.result !== 'boolean') {
      return settle(test, 'error', 'invalid');
    }
    settle(test, String(body.result));
  }

  // A structured field item (RFC 9651) that is the boolean true, with any parameters well-formed. Anything else,
  // such as a list, another type, or text that doesn't parse, isn't an opt-in.
  const SF_KEY = '[a-z*][a-z0-9_.*-]*';
  const SF_VALUE = '(?:"(?:[\\x20-\\x21\\x23-\\x5b\\x5d-\\x7e]|\\\\["\\\\])*"|\\?[01]|-?\\d{1,15}(?:\\.\\d{1,3})?|[A-Za-z*][!#$%&\'*+.^_`|~0-9A-Za-z:/-]*)';
  const OPTED_IN = new RegExp(`^ *\\?1(?:; *${SF_KEY}(?:=${SF_VALUE})?)* *$`);

  function loadModule(decl) {
    if (modules.has(decl.url)) return modules.get(decl.url);
    const module = { controller: new AbortController(), tests: new Set(), dirty: false };
    module.promise = (async () => {
      if (!isSecureContext || !decl.sameOrigin) throw 'unavailable';
      // The module has to opt in with `External-Query-Module: ?1`, and match integrity() if there is one. A page on
      // a static host that can't send headers can set window.externalQueriesSkipModuleOptIn = true, for demos only.
      // TODO: arronei: the check is a fetch of its own, and import() fetches the module again, so a server that
      // answers the two differently gets past it. The spec makes them one fetch; script can't read the headers or
      // the bytes of the response that import() uses.
      const SKIP_OPT_IN = window.externalQueriesSkipModuleOptIn === true;
      if (decl.integrity || !SKIP_OPT_IN) {
        let check;
        try {
          check = await fetch(decl.url, { integrity: decl.integrity || undefined, credentials: decl.credentials });
        } catch {
          throw 'unavailable';
        }
        if (!check.ok) throw 'unavailable';
        if (!SKIP_OPT_IN && !OPTED_IN.test(check.headers.get('External-Query-Module') ?? '')) throw 'unavailable';
      }
      let exports;
      try {
        exports = await import(decl.url);
      } catch {
        throw 'unavailable';
      }
      if (typeof exports.default !== 'function') throw 'invalid';
      if (typeof exports.watch === 'function') exports.watch(() => refresh(module), module.controller.signal);
      return exports.default;
    })();
    module.promise.catch(() => {});
    modules.set(decl.url, module);
    return module;
  }

  // Runs `fn` in the next rendering, just after animation frame callbacks.
  // TODO: arronei: a hidden page doesn't render, so a timer stands in after 100ms. The spec waits for a rendering.
  function nextFrame(fn) {
    let done = false;
    const once = () => done || ((done = true), fn());
    requestAnimationFrame(once);
    setTimeout(once, 100);
  }

  // Calling `refresh` marks the module's tests; they are asked again once, in the next frame.
  function refresh(module) {
    if (module.dirty || module.controller.signal.aborted) return;
    module.dirty = true;
    nextFrame(() => {
      module.dirty = false;
      for (const test of module.tests) {
        if (test.inFlight) test.again = true;
        else askScript(test, test.decl.timeout, false);
      }
    });
  }

  async function askScript(test, timeout, first) {
    const module = loadModule(test.decl);
    module.tests.add(test);
    test.inFlight = true;
    const call = (test.calls = (test.calls ?? 0) + 1);
    let timedOut = false;
    if (timeout) {
      setTimeout(() => {
        if (test.calls !== call || !test.inFlight) return;
        timedOut = true;
        settle(test, 'error', 'timeout');
      }, timeout);
    }
    let answer;
    try {
      const fn = await module.promise;
      await new Promise((resolve) => setTimeout(resolve)); // In a task, never during style or layout.
      const result = await fn(...test.values);
      answer = typeof result === 'boolean' ? [String(result)] : ['error', 'invalid'];
    } catch (e) {
      answer = ['error', e === 'unavailable' || e === 'invalid' ? e : 'invalid'];
    }
    test.inFlight = false;
    if (timedOut || test.calls !== call || module.controller.signal.aborted) return;
    settle(test, ...answer);
    if (!first && (test.flips ?? 0) > 2) {
      console.warn(`External query ${test.name}(${test.values.join(', ')}) changed in several renderings in a row.`);
      test.flips = 0;
    }
    if (test.again) {
      test.again = false;
      askScript(test, timeout, false);
    }
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Applying answers

  const flags = document.createElement('style'); // :root { --xq-N: true } for each param() that is true.
  let scheduled = false;

  function changed() {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(apply);
  }

  function apply() {
    scheduled = false;
    // Ask every test that a rule needs, now that the names may point somewhere new. A test no rule needs any more
    // reports "unasked" again, and keeps its state for when it is needed again.
    for (const test of tests.values()) test.needed = false;
    for (const [el, sheet] of sheets) {
      if (!el.isConnected) continue;
      const needed = [...sheet.blocks.filter((b) => b.kind === 'param').flatMap((b) => paramTests(b.condition)),
        ...sheet.ifs.map((f) => f.test).filter(Boolean)];
      for (const node of needed) {
        const test = testFor(node.name, node.values);
        if (!test) continue;
        test.needed = true;
        if (!test.asked) ask(test, sheet.renderBlocking);
        else if (test.decl.kind === 'script' && !modules.has(test.decl.url)) {
          // Its module was unloaded and is declared again: load it again, which calls watch() again. Only a test
          // that is still pending is asked.
          if (test.state === 'pending') askScript(test, test.decl.timeout, true);
          else loadModule(test.decl).tests.add(test);
        }
      }
    }
    for (const sheet of sheets.values()) {
      for (const block of sheet.blocks) {
        const media = evaluate(block.condition, block.kind) ? 'all' : 'not all';
        if (block.rule && block.rule.media.mediaText !== media) block.rule.media.mediaText = media;
      }
    }
    const on = all('ifs').filter((f) => f.test && paramTest(f.test)).map((f) => `--xq-${f.id}: true;`);
    const text = `:root { ${on.join(' ')} }`;
    if (flags.textContent !== text) flags.textContent = text;
    if (!flags.isConnected) document.head?.append(flags);
    for (const test of tests.values()) {
      if (test.status === test.reported) continue;
      test.reported = test.status;
      nextFrame(() => {
        for (const view of test.views.values()) {
          const event = new Event('change');
          view.onchange?.call(view, event);
          view.dispatchEvent(event);
        }
      });
    }
    settleReady();
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Finding style sheets

  const ours = new WeakSet(); // The <style> elements this script made.

  function absolutize(text, base) {
    return text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => {
      if (/^(data:|#|[a-z][\w+.-]*:)/i.test(url)) return all;
      return `url(${q}${new URL(url, base).href}${q})`;
    }).replace(/@import\s+(['"])([^'"]+)\1/gi, (all, q, url) => `@import ${q}${new URL(url, base).href}${q}`);
  }

  function take(el, text, base, sameOrigin, renderBlocking) {
    const result = transform(text, base);
    // A cross-origin style sheet's URL can't be a fetch() referrer, so its requests get the document's.
    for (const decl of result.decls) Object.assign(decl, { sameOrigin, referrer: sameOrigin ? base : undefined });
    // The rewritten text goes in a <style> element of our own, just after the author's element, whose own style sheet
    // is turned off. A <style> element's text is left as the author wrote it.
    const target = document.createElement('style');
    target.media = el.media;
    ours.add(target);
    el.after(target);
    // The style sheet's disabled flag, not the element's disabled attribute. A <link> may not have its sheet yet.
    const off = () => el.sheet && (el.sheet.disabled = true);
    if (!off()) el.addEventListener('load', off, { once: true });
    target.textContent = result.text;
    for (const block of result.blocks) block.rule = findRule(target.sheet, block.id);
    sheets.set(el, { ...result, renderBlocking, target, source: text });
    watchConditions(result.decls);
    changed();
  }

  function findRule(parent, id) {
    for (const rule of parent?.cssRules ?? []) {
      if (rule instanceof CSSMediaRule && rule.media.mediaText === `(max-width: -${id}px)`) return rule;
      const found = rule.cssRules && findRule(rule, id);
      if (found) return found;
    }
    return null;
  }

  const watched = new Set();
  function watchConditions(decls) {
    for (const c of decls.flatMap((d) => d.conditions)) {
      if (c.at !== 'media' || watched.has(c.prelude)) continue;
      watched.add(c.prelude);
      matchMedia(c.prelude).addEventListener('change', changed);
    }
  }

  async function consider(el) {
    if (ours.has(el)) return;
    const renderBlocking = document.readyState === 'loading';
    if (el instanceof HTMLStyleElement) {
      // The parser is still adding text to a <style> element that has no sheet yet. A <style> element is read again
      // when its text changes, or when the browser gives it a new style sheet, which isn't turned off.
      if (!el.sheet || (sheets.get(el)?.source === el.textContent && el.sheet.disabled)) return;
      sheets.get(el)?.target?.remove();
      sheets.delete(el);
      if (MIGHT_USE.test(el.textContent)) take(el, el.textContent, document.baseURI, true, renderBlocking);
    } else if (sheets.has(el)) {
      return;
    } else if (el.relList?.contains('stylesheet') && el.href && !el.disabled) {
      sheets.set(el, { decls: [], blocks: [], ifs: [] }); // Taken while its text loads.
      let text;
      try {
        text = await (await fetch(el.href)).text();
      } catch {
        return; // A cross-origin style sheet without CORS can't be read.
      }
      if (!MIGHT_USE.test(text)) return;
      const sameOrigin = new URL(el.href).origin === location.origin;
      take(el, absolutize(text, el.href), el.href, sameOrigin, renderBlocking);
    }
  }

  function scan() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(consider);
    for (const [el, sheet] of sheets) {
      if (el.isConnected) continue;
      sheet.target?.remove();
      sheets.delete(el);
    }
    // A module no @script rule declares any more has its watch() signal aborted.
    const declared = new Set(all('decls').filter((d) => d.kind === 'script').map((d) => d.url));
    for (const [url, module] of modules) {
      if (declared.has(url)) continue;
      module.controller.abort();
      modules.delete(url);
    }
    changed();
  }

  new MutationObserver(scan).observe(document, { childList: true, subtree: true, characterData: true });
  addEventListener('DOMContentLoaded', scan);

  // ---------------------------------------------------------------------------------------------------------------
  // document.externalQueries

  let ready;
  let readyResolve = null;
  function settleReady() {
    const pending = [...tests.values()].some((t) => t.needed && t.state === 'pending' && !t.abandoned);
    if (pending && !readyResolve) ready = new Promise((resolve) => (readyResolve = resolve));
    if (!pending && readyResolve) {
      readyResolve(document.externalQueries);
      readyResolve = null;
    }
  }

  const externalQueries = {
    get(name, ...values) {
      const test = testFor(name, values);
      if (!test) return null;
      if (!test.views.has(name)) test.views.set(name, new ExternalQuery(name, test));
      return test.views.get(name);
    },
    get ready() {
      return ready ?? Promise.resolve(externalQueries);
    },
  };
  Object.defineProperty(Document.prototype, 'externalQueries', { get: () => externalQueries, configurable: true });

  window.ExternalQueries = {
    // Re-read the page's style sheets, for example after changing a <style> element's text.
    update: scan,
    // For tests: rewrite a style sheet's text without applying it.
    transform: (text, base = document.baseURI) => transform(text, base),
    parseCondition,
  };

  scan();
})();
