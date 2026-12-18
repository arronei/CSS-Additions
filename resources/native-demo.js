// Shows whether the browser's own implementation of a proposal does what its spec says, with no polyfill. A native
// demo page loads this script and resources/native-demo.css, and never a polyfill:
//
//   <link rel="stylesheet" href="../../resources/native-demo.css">
//   <script src="../../resources/native-demo.js"
//           data-feature="hidden=&quot;visually&quot;"
//           data-native="'x' in HTMLElement.prototype"
//           data-flag="Enable HTML Additions"
//           data-polyfill-demo="../polyfill/demo.html"></script>
//
// data-feature: the feature's name, shown in the banner.
// data-native: a JavaScript expression that is true when the browser implements the feature, or "undetectable" when no
//   script-visible sign exists (an amber banner; rows are then judged only by their own results and preconditions). It runs when this
//   script runs, before the page's own scripts, so load this script in the <head> and before anything else.
// data-flag: the chrome://flags entry that turns the feature on in a patched build, such as "Enable HTML Additions"
//   or "Enable CSS Additions".
// data-polyfill-demo: the polyfill demo's address, linked from the banner.
// data-banner-note: optional text shown in the banner whether or not the feature is detected, for example a flag that
//   some checks need.
//
// The banner goes at the top of the page, or into an element with id="native-demo-banner" if the page has one (for
// example, so that a skip link stays the first thing on the page). Then, from the page's script:
//
//   NativeDemo.check(label, specLink, () => ({ pass, expected, actual }), options)
//     An automated check. The function returns whether the behavior matches the spec, and what was expected and
//     seen, as text. It may throw, which fails the check, or return { skip: 'why' } when this browser can't run it
//     (for example, a missing testing API), which is neither a pass nor a fail. It may be async. options:
//       in: the element, or a selector for it, that the result row goes into. Without it, a "Checks" section at the
//         end of the page.
//       unchanged: true for a check of behavior the feature must not change, which passes without the feature too.
//         It shows UNCHANGED when it passes, never PASS. Every other check that fails without the feature shows NOT
//         SUPPORTED instead of FAIL, and one that passes without the feature shows PASSES WITHOUT THE FEATURE: the
//         check is broken, because it doesn't need the feature to pass. Those are counted apart in the summary.
//       expected: the expected result, as text, shown before the check runs and kept if the check throws.
//       rerunOn: [[target, 'event type'], …]: user interactions after which every check runs again. Events of those
//         types that the checks themselves cause, such as hashchange or toggle, are ignored.
//   NativeDemo.checkAsync(label, specLink, async () => …, options): the same, spelled out for async checks.
//   NativeDemo.look(label, specLink, { instruction, live, reference, liveCaption, referenceCaption, in, precondition })
//     A check only a person can make. It shows the instruction, the live element (an element of the page, which is
//     moved into the row, or HTML) beside a reference made with plain HTML and CSS (HTML; it is put in a shadow root
//     so the page's styles don't reach it), and Pass and Fail buttons. The reader's answer is kept for the session.
//     precondition: a function that returns true when this browser can pass the row at all, for example because the
//     element is rendered; false, or a string that says why not, otherwise (it may also throw). It runs after each run
//     of the checks, and its effects on focus, scroll, the fragment, and popovers are undone. When it fails, or the
//     feature isn't detected, the row shows NOT SUPPORTED and its buttons are disabled, so it can't be marked Pass.
//   NativeDemo.rerun(): runs every automated check again. The summary bar has a button for it too.
//   NativeDemo.same(expected, actual): { pass, expected, actual } for two values, compared with Object.is.
//   NativeDemo.fragment(id): navigates to #id without adding a history entry ('' to clear the fragment).
//   NativeDemo.supported: the result of data-native.
//   NativeDemo.ready: a promise for the first run of the checks. NativeDemo.results(): every row's current result.
//
// Each check runs alone, in order. Afterward the page's focus, selection, scroll position, fragment, and open popovers
// are put back as they were, so a check can focus an element, navigate to a fragment, or open a popover. A check
// that does that synchronously doesn't flash on screen, because the page isn't painted until it returns.
(() => {
  'use strict';
  const script = document.currentScript;
  const data = script?.dataset ?? {};
  const feature = data.feature || 'this feature';
  const flag = data.flag || '';
  const polyfillDemo = data.polyfillDemo || '';
  const bannerNote = data.bannerNote || '';

  // true, false, or null when data-native is "undetectable": the feature has no script-visible sign, so nothing is
  // gated on detection and each row's own result, or its precondition, says whether this browser does it.
  let supported = false;
  let detectError = null;
  if (data.native === 'undetectable') {
    supported = null;
  } else if (data.native) {
    try { supported = !!Function(`"use strict"; return (${data.native});`)(); } catch (e) { detectError = e; }
  }

  const STATUS = {
    pass: ['✓', 'PASS'],
    fail: ['✗', 'FAIL'],
    unchanged: ['=', 'UNCHANGED'],
    broken: ['⚠', 'PASSES WITHOUT THE FEATURE — check is broken'],
    unsupported: ['–', 'NOT SUPPORTED'],
    skip: ['?', 'CAN’T RUN HERE'],
    running: ['…', 'RUNNING'],
    todo: ['👁', 'CHECK BY EYE'],
    'look-pass': ['✓', 'PASS (you checked)'],
    'look-fail': ['✗', 'FAIL (you checked)'],
    'look-unsupported': ['–', 'NOT SUPPORTED'],
  };

  const checks = [];
  const looks = [];
  let defaultContainer = null;
  let summary = null;
  let running = null;
  let rerunPending = false;
  // True while the checks run, and until the events they caused (toggle, hashchange, …) have been dispatched.
  let causedByCheck = false;
  let ranOnce = false; // The summary is first written when the first run ends.
  let headingLevel = 3;

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key.startsWith('aria-') || key.startsWith('data-') || key === 'role' || key === 'href' || key === 'type') node.setAttribute(key, value);
      else node[key] = value;
    }
    node.append(...children.filter((child) => child != null));
    return node;
  };
  const resolve = (target) => (typeof target === 'string' ? document.querySelector(target) : target);
  const text = (value) => (typeof value === 'string' ? value : value === undefined ? 'undefined' : JSON.stringify(value));
  const specLabel = (href) => {
    try { return `Spec: ${decodeURIComponent(new URL(href, location.href).hash || 'section')}`; } catch { return 'Spec'; }
  };

  function container(options) {
    const target = resolve(options?.in);
    if (target) return target;
    if (!defaultContainer) {
      defaultContainer = el('section', { class: 'nd-default-checks', 'aria-labelledby': 'nd-default-checks-heading' },
        el('h2', { id: 'nd-default-checks-heading', text: 'Checks' }));
      (document.querySelector('main') ?? document.body).append(defaultContainer);
    }
    return defaultContainer;
  }

  function badge(status) {
    const [symbol, word] = STATUS[status];
    return el('span', { class: 'nd-badge', 'data-status': status },
      el('span', { class: 'nd-badge-symbol', 'aria-hidden': 'true', text: symbol }), ` ${word}`);
  }

  function heading(label, specLink) {
    return el(`h${headingLevel}`, { class: 'nd-label' }, label, ' ',
      specLink ? el('a', { class: 'nd-spec', href: specLink, text: specLabel(specLink) }) : null);
  }

  // Automated checks.

  function addCheck(label, specLink, fn, options = {}) {
    const row = el('article', { class: 'nd-check', 'data-status': 'running' });
    const check = { label, specLink, fn, options, row, status: 'running', expected: text(options.expected ?? ''), actual: '', note: '' };
    checks.push(check);
    renderCheck(check);
    const mount = () => container(options).append(row);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
    for (const [target, type] of options.rerunOn ?? []) {
      const node = resolve(target);
      node?.addEventListener(type, () => {
        // Events that the checks themselves cause, such as toggle or hashchange, arrive during a run or just after
        // it. They are ignored, so a check can't set off another run, and that run another, forever.
        if (causedByCheck) return;
        setTimeout(() => NativeDemo.rerun(), 50);
      });
    }
    if (loaded) schedule();
    return check;
  }

  function renderCheck(check) {
    const { row, status } = check;
    row.dataset.status = status;
    const details = el('dl', { class: 'nd-values' },
      el('dt', { text: 'Expected' }), el('dd', { text: check.expected || '—' }),
      el('dt', { text: status === 'skip' ? 'Why' : 'Actual' }), el('dd', { text: check.actual || (status === 'running' ? 'Running…' : '—') }));
    row.replaceChildren(badge(status), el('div', { class: 'nd-body' }, heading(check.label, check.specLink), details,
      check.note ? el('p', { class: 'nd-note', text: check.note }) : null));
    updateSummary();
  }

  function snapshot() {
    const selection = getSelection();
    return {
      active: document.activeElement,
      x: scrollX,
      y: scrollY,
      hash: location.hash,
      ranges: Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i).cloneRange()),
      popovers: new Set(document.querySelectorAll(':popover-open')),
    };
  }

  function restore(state) {
    for (const popover of document.querySelectorAll(':popover-open')) {
      if (!state.popovers.has(popover)) {
        try { popover.hidePopover(); } catch {}
      }
    }
    if (location.hash !== state.hash) NativeDemo.fragment(state.hash.slice(1));
    if (state.active && state.active !== document.body && state.active.isConnected) {
      state.active.focus({ preventScroll: true });
    } else {
      // Nothing had focus. Blurring would leave the place where Tab starts from at the element the check focused, so
      // the next Tab would skip ahead. Put it back at the top of the page instead, where it is when a page loads.
      const marker = el('span', { tabIndex: -1 });
      document.body.prepend(marker);
      marker.focus({ preventScroll: true });
      marker.blur();
      marker.remove();
    }
    const selection = getSelection();
    selection.removeAllRanges();
    for (const range of state.ranges) selection.addRange(range);
    scrollTo(state.x, state.y);
  }

  async function runCheck(check) {
    check.status = 'running';
    check.note = '';
    renderCheck(check);
    const state = snapshot();
    let result;
    let timer;
    try {
      result = await Promise.race([
        Promise.resolve().then(check.fn),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('The check took more than 5 seconds.')), 5000); }),
      ]);
    } catch (error) {
      result = { pass: false, error };
    } finally {
      clearTimeout(timer);
      restore(state);
    }
    result ??= { pass: false, actual: 'The check returned nothing.' };
    check.expected = text(result.expected ?? check.options.expected ?? check.expected);
    if (result.skip) {
      check.status = 'skip';
      check.actual = result.skip;
    } else {
      check.actual = result.error ? `${result.error.name}: ${result.error.message}` : text(result.actual);
      if (result.pass) {
        if (check.options.unchanged) {
          check.status = 'unchanged';
        } else if (supported === false) {
          // A check of the feature that passes without it doesn't test the feature.
          check.status = 'broken';
          check.note = 'This passed although the feature wasn’t detected, so it doesn’t need the feature to pass: the check is broken.';
        } else {
          check.status = 'pass';
        }
      } else {
        check.status = supported !== false || check.options.unchanged ? 'fail' : 'unsupported';
      }
    }
    if (check.options.unchanged) check.note ||= 'Behavior the feature must not change: it passes with or without the feature.';
    renderCheck(check);
  }

  let loaded = false;
  let scheduled = null;
  function schedule() {
    scheduled ??= new Promise((done) => setTimeout(done)).then(() => NativeDemo.rerun()).finally(() => { scheduled = null; });
    return scheduled;
  }

  // Checks for a person.

  function addLook(label, specLink, options = {}) {
    const key = `native-demo:${location.pathname}:${label}`;
    let stored = null;
    try { stored = sessionStorage.getItem(key); } catch {}
    const look = { label, specLink, options, status: 'todo', verdict: stored === 'pass' || stored === 'fail' ? stored : null, blocked: null };
    looks.push(look);
    const row = el('article', { class: 'nd-look', 'data-status': look.status });
    look.row = row;

    const compare = el('div', { class: 'nd-compare' });
    if (options.live) {
      const live = el('div', { class: 'nd-live' });
      if (typeof options.live === 'string' && options.live.trim().startsWith('<')) live.innerHTML = options.live;
      else if (resolve(options.live)) live.append(resolve(options.live));
      compare.append(el('figure', {}, el('figcaption', { text: options.liveCaption || 'This browser, live' }), live));
    }
    if (options.reference) {
      const host = el('div', { class: 'nd-reference' });
      const root = host.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>:host { display: block; }</style>${options.reference}`;
      compare.append(el('figure', {}, el('figcaption', { text: options.referenceCaption || 'Reference: plain HTML and CSS, what it should look like' }), host));
    }

    const verdict = (value) => {
      if (look.blocked) return;
      look.verdict = look.verdict === value ? null : value;
      try {
        if (look.verdict) sessionStorage.setItem(key, value); else sessionStorage.removeItem(key);
      } catch {}
      render();
    };
    const passButton = el('button', { type: 'button', class: 'nd-verdict', 'data-verdict': 'pass', text: '✓ Pass: it does' });
    const failButton = el('button', { type: 'button', class: 'nd-verdict', 'data-verdict': 'fail', text: '✗ Fail: it doesn’t' });
    passButton.addEventListener('click', () => verdict('pass'));
    failButton.addEventListener('click', () => verdict('fail'));
    const badgeSlot = el('span');
    const instruction = el('div', { class: 'nd-instruction' });
    if (options.instruction instanceof Node) instruction.append(options.instruction);
    else instruction.innerHTML = options.instruction ?? '';
    const hint = el('p', { class: 'nd-note' });
    look.hint = (message) => { hint.textContent = message; hint.hidden = !message; };
    look.hint(options.hint || '');
    const blockedNote = el('p', { class: 'nd-note nd-blocked' });

    // Whether this browser can pass the row at all: the feature is detected and the row's precondition holds.
    look.evaluate = () => {
      let why = supported !== false ? null : `This browser doesn’t implement ${feature}, so it can’t pass this check.`;
      if (!why && options.precondition) {
        try {
          const ok = options.precondition();
          if (ok !== true) why = typeof ok === 'string' && ok ? ok : 'The check’s precondition failed in this browser.';
        } catch (error) {
          why = `The check’s precondition threw ${error.name}: ${error.message}`;
        }
      }
      look.blocked = why;
      render();
    };

    function render() {
      look.status = look.blocked ? 'look-unsupported' : look.verdict ? `look-${look.verdict}` : 'todo';
      row.dataset.status = look.status;
      badgeSlot.replaceChildren(badge(look.status));
      for (const button of [passButton, failButton]) {
        button.disabled = !!look.blocked;
        button.setAttribute('aria-pressed', String(!look.blocked && look.verdict === button.dataset.verdict));
      }
      blockedNote.textContent = look.blocked ? `${look.blocked} The Pass and Fail buttons are disabled.` : '';
      blockedNote.hidden = !look.blocked;
      updateSummary();
    }
    row.append(badgeSlot, el('div', { class: 'nd-body' }, heading(label, specLink), instruction, blockedNote,
      compare.childElementCount ? compare : null, hint,
      el('div', { class: 'nd-verdicts', role: 'group', 'aria-label': `Your result for: ${label}` }, passButton, failButton)));
    look.blocked = supported !== false ? null : `This browser doesn’t implement ${feature}, so it can’t pass this check.`;
    render();
    const mount = () => container(options).append(row);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
    return look;
  }

  // The banner and the summary bar.

  function buildChrome() {
    const banner = el('section', { class: 'nd-banner', 'data-supported': String(supported), 'aria-label': 'Implementation status' });
    if (supported === null) {
      banner.append(
        el('p', { class: 'nd-banner-title' }, el('span', { 'aria-hidden': 'true', text: '? ' }), 'Can’t detect this feature from script'),
        el('p', { text: `Script can’t tell whether this browser implements ${feature}, so nothing below is gated on it. ` +
          `This page loads no polyfill: each PASS or FAIL is the browser’s own result, and a row that needs something ` +
          `this browser lacks says so.` }));
    } else if (supported) {
      banner.append(
        el('p', { class: 'nd-banner-title' }, el('span', { 'aria-hidden': 'true', text: '✓ ' }), 'Native implementation detected'),
        el('p', { text: `This browser implements ${feature} itself. This page loads no polyfill, so every result below is the browser’s own.` }));
    } else {
      const flagText = flag ? `turn on chrome://flags '${flag}'` : 'turn on the proposal’s flag in chrome://flags';
      banner.append(...[
        el('p', { class: 'nd-banner-title' }, el('span', { 'aria-hidden': 'true', text: '✗ ' }), 'Not supported in this browser'),
        el('p', { text: `This page tests the browser's own implementation and loads no polyfill. ` +
          `Use a Chromium build with the patch and ${flagText}.` }),
        polyfillDemo ? el('p', {}, el('a', { href: polyfillDemo, text: 'Open the polyfill demo instead' }), ' to see the behavior in any browser.') : null,
        detectError ? el('p', { class: 'nd-note', text: `Feature detection threw ${detectError.name}: ${detectError.message}` }) : null,
      ].filter(Boolean));
    }
    if (bannerNote) banner.append(el('p', { class: 'nd-banner-note', text: bannerNote }));
    const slot = document.getElementById('native-demo-banner');
    if (slot) slot.replaceChildren(banner);
    else document.body.prepend(banner);

    // A live region: it is written once at the end of each run (aria-busy while the checks run), and when the reader
    // marks a check by eye, so a screen reader announces the totals and not every step.
    const counts = el('p', { class: 'nd-counts', role: 'status', 'aria-busy': 'true', text: 'Running the checks…' });
    const rerun = el('button', { type: 'button', class: 'nd-rerun', text: 'Run the checks again' });
    rerun.addEventListener('click', () => NativeDemo.rerun());
    summary = el('section', { class: 'nd-summary', 'aria-label': 'Summary of the checks' }, counts, rerun);
    banner.after(summary);
    // The summary bar is sticky, so a fragment navigation or scrollIntoView() would put the target under it.
    const pad = () => { document.documentElement.style.scrollPaddingTop = `${summary.offsetHeight + 8}px`; };
    if (typeof ResizeObserver === 'function') new ResizeObserver(pad).observe(summary);
    pad();
  }

  function updateSummary() {
    if (!summary || causedByCheck || !ranOnce) return; // Written once, when a run ends.
    const count = (list, status) => list.filter((item) => item.status === status).length;
    const parts = [
      ['pass', `${count(checks, 'pass')} passed`],
      ['fail', `${count(checks, 'fail')} failed`],
      ['unsupported', `${count(checks, 'unsupported')} not supported`],
      ['broken', `${count(checks, 'broken')} pass without the feature (broken)`],
      ['unchanged', `${count(checks, 'unchanged')} unchanged`],
      ['skip', `${count(checks, 'skip')} can’t run here`],
    ];
    const checked = count(looks, 'look-pass') + count(looks, 'look-fail');
    const counts = summary.querySelector('.nd-counts');
    counts.replaceChildren(el('strong', { text: 'Automated: ' }));
    parts.filter(([status], i) => i < 3 || count(checks, status)).forEach(([status, words], i) => {
      if (i) counts.append(' · ');
      counts.append(el('span', { class: 'nd-count', 'data-status': status }, el('span', { 'aria-hidden': 'true', text: `${STATUS[status][0]} ` }), words));
    });
    counts.append(el('br'), el('strong', { text: 'By eye: ' }),
      el('span', { class: 'nd-count', 'data-status': 'todo' }, el('span', { 'aria-hidden': 'true', text: '👁 ' }), `${count(looks, 'todo')} to check by eye`),
      count(looks, 'look-unsupported') ? ' · ' : '',
      count(looks, 'look-unsupported') ? el('span', { class: 'nd-count', 'data-status': 'unsupported' },
        el('span', { 'aria-hidden': 'true', text: '– ' }), `${count(looks, 'look-unsupported')} not supported`) : '',
      checked ? ` · you marked ${count(looks, 'look-pass')} pass and ${count(looks, 'look-fail')} fail` : '');
  }

  const NativeDemo = {
    supported,
    check: (label, specLink, fn, options) => addCheck(label, specLink, fn, options),
    checkAsync: (label, specLink, fn, options) => addCheck(label, specLink, fn, options),
    look: (label, specLink, options) => addLook(label, specLink, options),
    same: (expected, actual) => ({ pass: Object.is(expected, actual), expected: text(expected), actual: text(actual) }),
    fragment(id) {
      // location.replace() navigates to the fragment, which updates :target, without a new history entry.
      location.replace(`#${id}`);
      if (!id) history.replaceState(history.state, '', location.href.replace(/#$/, ''));
    },
    headingLevel(level) { headingLevel = level; },
    async rerun() {
      if (running) {
        rerunPending = true;
        return running;
      }
      causedByCheck = true;
      summary?.querySelector('.nd-counts').setAttribute('aria-busy', 'true');
      running = (async () => {
        for (const check of checks) await runCheck(check);
        for (const look of looks) {
          const state = snapshot();
          try { look.evaluate(); } finally { restore(state); }
        }
        // Let the events that the checks caused be dispatched while they are still marked as caused by a check: the
        // tasks already queued (toggle, hashchange, focus), then a rendering update, then the tasks that queued.
        await new Promise((done) => setTimeout(done));
        await new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
      })();
      try { await running; } finally {
        running = null;
        ranOnce = true;
        causedByCheck = false;
        summary?.querySelector('.nd-counts').setAttribute('aria-busy', 'false');
        updateSummary();
      }
      if (rerunPending) {
        rerunPending = false;
        await NativeDemo.rerun();
      }
    },
    results: () => [
      ...checks.map(({ label, status, expected, actual, note }) => ({ kind: 'automated', label, status, expected, actual, note })),
      ...looks.map(({ label, status, blocked }) => ({ kind: 'look', label, status, note: blocked ?? '' })),
    ],
  };
  let readyResolve;
  NativeDemo.ready = new Promise((done) => { readyResolve = done; });
  window.NativeDemo = NativeDemo;

  const start = () => {
    buildChrome();
    // After load, so that layout, fonts, and the page's own scripts are done.
    const run = () => { loaded = true; schedule().then(readyResolve); };
    if (document.readyState === 'complete') run();
    else addEventListener('load', run, { once: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
