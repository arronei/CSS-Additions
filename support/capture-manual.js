// For manual tests of protected evaluation, whose painted style script can't see: codes that only the painted style shows,
// and a watch on what script can observe. The tester types the codes that three documents paint. A browser that doesn't
// know the feature paints none, and one that ignores a change of the actual value paints other ones.
// https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles
//
//   painted_codes({ on: '(screen-capture: active)', off: '(screen-capture: none)', when: ['captured', 'not captured'] })
//
// on, off: media queries for the painted value under test, and for the observable value. Script must always see `off`.
// when: the words for the two, as in the page's text.
// remember: optional, true to keep the tester's progress if the page is reloaded, and to add a "Start again" button.
//
// The page needs elements with the ids samples, checks (a <ul>), and log, and a <video id="preview"> if it captures.
// Each <section class="test"> is a test with a verdict of its own: the script adds its Pass and Fail buttons. In a section:
//   <input data-code="on">     a step: the tester types the codes for `on`, or for `off`. Steps go in order. Optional:
//     data-capture="browser"   this section's capture of the tab ("window": of a window, "monitor": of a screen, "any") must be
//                              running; "none": it must have ended;
//     data-after="away"        the tester must have been in another tab since the step before.
//   <button class="share" data-surface="browser">, <button class="stop">: captures that the page starts.
//   data-frames on the section: script also reads every frame of those captures. It needs capture.js, loaded first.
'use strict';

const CODES_IMAGE = new URL('codes-image.svg', document.currentScript.src).href;

function painted_codes({ on, off, when, remember = false }) {
  const $ = (id) => document.getElementById(id);
  const log = (text) => { $('log').textContent += `${new Date().toISOString().slice(11, 23)} ${text}\n`; };
  const known = matchMedia(`(${off}), not all and (${off})`).matches;
  const say = (value) => (value === 'on' ? when[0] : when[1]);
  const can_share = !!navigator.mediaDevices?.getDisplayMedia;

  // ---- The samples: this page, a frame of another origin, and a frame without script ----
  // The style under `on` has paint-only properties, which must be painted, and others, which must not. The transitions would show as a
  // slow fade, and the images as a request.
  const run = String(Math.random()).slice(2);
  const image = (name) => `${CODES_IMAGE}?${run}-${name}`;
  const STYLE = `.sample, .sample * { forced-color-adjust: none; transition: all 10s; }
    .sample { position: relative; display: inline-block; box-sizing: border-box; width: 10em; height: 2.4em; margin: 10px; padding: 0 .6em; font: 16px/2.1 Arial, sans-serif; white-space: nowrap;
      color: rgb(60 60 60); background-color: rgb(255 214 150); border: 2px solid rgb(160 160 160); }
    .code { position: relative; display: inline-block; width: 2.4em; height: 1.6em; vertical-align: top; user-select: none; }
    .code span { position: absolute; inset: 0; color: transparent; font: bold 18px/1.8 monospace; }
    .fetch { position: absolute; right: 0; bottom: 0; width: 1px; height: 1px; }
    @media ${on} {
      .sample { color: white; background-color: rgb(20 60 200); background-image: repeating-linear-gradient(45deg, transparent 0 6px, rgb(255 255 255 / .15) 6px 12px);
        border-color: rgb(10 30 100); outline: 3px dashed rgb(20 60 200); box-shadow: 0 0 0 7px rgb(20 60 200 / .3); text-decoration: underline wavy;
        width: 30em; padding: 2em; font-weight: 900; }
      .sample .label { display: none; }
      .code :first-child { color: white; }
      .fetch { background-image: url("${image('on')}"); }
    }
    @media ${off} { .code :last-child { color: black; } .fetch { background-image: url("${image('off')}"); } }`;
  const sample = (number) => `<span class="sample"><span class="label">Code ${number}: </span><span class="code"><span></span><span></span></span><i class="fetch"></i></span>`;
  const NAMES = ['This page', 'The frame from another origin', 'The frame without script'];
  $('samples').className = 'samples';
  $('samples').innerHTML = `<div><div>1. This page</div>${sample(1)}</div>
    <div><div>2. A frame from another origin</div><iframe title="Sample 2" sandbox="allow-scripts"></iframe></div>
    <div><div>3. A frame without script</div><iframe title="Sample 3" sandbox="allow-same-origin"></iframe></div>
    <p><button type="button" class="repaint">Paint again</button>${remember ? ' <button type="button" class="restart">Start again</button>' : ''} <span id="state" role="status"></span></p>`;
  const [cross, no_script] = $('samples').querySelectorAll('iframe');
  const style = document.createElement('style');
  // In view, so that the tester can read the codes at every step.
  style.textContent = `${STYLE} .samples { position: sticky; top: 0; z-index: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 40px 0 .25rem; background: white; border-block-end: 1px solid #ccc; font-size: 13px; }
    .samples iframe { display: block; width: 100%; height: 60px; border: 0; } .samples p { grid-column: 1 / -1; margin: 0; }
    @media (max-width: 44rem) { .samples { grid-template-columns: 1fr; } }
    .test { margin-block: 2rem; padding: .25rem 1rem 1rem; border: 1px solid #aaa; } .test h2 { font-size: 1.1rem; }
    #state, .result { font-weight: bold; } #log { font: 13px ui-monospace, monospace; white-space: pre-wrap; background: #eee; padding: .5rem; }
    .swatch { position: fixed; left: 176px; top: 0; width: 32px; height: 32px; z-index: 2147483646; pointer-events: none; forced-color-adjust: none; background-color: rgb(255, 0, 0); transition: background-color 10s; }
    @media ${on} { .swatch { background-color: rgb(0, 0, 255); } }`;
  document.head.append(style);

  // Everything that script can observe in a document, as one object. It must stay the same whatever is painted.
  function observe(win, queries, run) {
    const { document: doc } = win;
    const elements = [...doc.querySelectorAll('.sample, .sample *, .x')];
    const PAINT = ['color', 'background-color', 'background-image', 'border-top-color', 'outline-style', 'outline-width', 'box-shadow', 'text-shadow', 'text-decoration-line',
      '-webkit-text-fill-color', 'opacity', 'filter', 'width', 'padding-top', 'display', 'font-weight'];
    return {
      'matchMedia()': queries.map((query) => win.matchMedia(query).matches).join(),
      'computed style': elements.map((element) => { const style = win.getComputedStyle(element); return PAINT.map((name) => style.getPropertyValue(name)).join(';'); }).join('\n'),
      // Only of boxes with a size of their own: a system setting can change how all text is drawn.
      'the size of a box': elements.filter((element) => element.matches('.sample, .code, .box')).map((element) => { const { width, height } = element.getBoundingClientRect(); return `${width}x${height}`; }).join(),
      'a running transition or animation': elements.map((element) => element.getAnimations?.().length ?? 0).join(),
      'requests': win.performance.getEntriesByType('resource').map(({ name }) => name).filter((name) => name.includes(run)).map((name) => name.split(`${run}-`)[1]).join(),
    };
  }
  const nudge = (element) => { element.style.marginLeft = element.style.marginLeft === '1px' ? '2px' : '1px'; };
  const set_codes = (doc, codes) => doc.querySelectorAll('.code span').forEach((span, i) => { span.textContent = codes[i]; });
  const queries = [on, off];
  const srcdoc = (number) => `<!doctype html><title>frame</title><style>body { margin: 0; background: white; } ${STYLE}</style>${sample(number)}`;
  no_script.srcdoc = srcdoc(3);
  cross.srcdoc = `${srcdoc(2)}<script>const nudge = ${nudge}, set_codes = ${set_codes}, observe = ${observe};
    addEventListener('message', ({ data }) => { if (data.codes) set_codes(document, data.codes); if (data.paint) nudge(document.body); });
    parent.postMessage('ready', '*'); setInterval(() => parent.postMessage(observe(window, ${JSON.stringify(queries)}, '${run}'), '*'), 250);<\/script>`;

  // The codes are made anew after every step. Each document has one for each value.
  const LETTERS = 'ACDEFHJKLMNPRTUVWXY34679'; // None that look alike.
  const make = () => [0, 1].map(() => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
  let codes = null;
  const expected = (value) => codes.map((code) => code[value === 'on' ? 0 : 1]).join('');
  function show_codes() {
    set_codes(document, codes[0]);
    cross.contentWindow?.postMessage({ codes: codes[1] }, '*');
    if (no_script.contentDocument) set_codes(no_script.contentDocument, codes[2]);
  }
  function new_codes() {
    const before = codes?.flat() ?? [];
    const fresh = [];
    while (fresh.length < 6) {
      const code = make();
      if (!before.includes(code) && !fresh.includes(code)) fresh.push(code);
    }
    codes = [fresh.slice(0, 2), fresh.slice(2, 4), fresh.slice(4)];
    show_codes();
  }
  no_script.onload = show_codes;
  function repaint() {
    nudge(document.querySelector('.samples > div')); // Not the sample itself, which has a transition.
    cross.contentWindow?.postMessage({ paint: true }, '*');
    if (no_script.contentDocument?.body) nudge(no_script.contentDocument.body);
    for (const element of document.querySelectorAll('table')) nudge(element);
  }

  // ---- What script checks in all tests ----
  const checks = Object.fromEntries([
    ['observe', 'Nothing that script can observe changed, in the three documents.'],
    ['requests', 'No image was requested for a rule that is only painted.'],
  ].map(([id, text]) => {
    const item = document.createElement('li');
    $('checks').append(item);
    return [id, { text, item, state: 'ok so far', why: '' }];
  }));
  function set(id, state, why = '') {
    const check = checks[id];
    if (check.state === 'FAILED') return; // A failure stays.
    if (state === 'FAILED') log(`FAILED: ${check.text} ${why}`);
    Object.assign(check, { state, why });
    render();
  }
  const documents = {};
  const requested = new Set(); // The documents that have asked for the image that the observable value needs.
  function compare(name, seen) {
    const { requests, ...rest } = seen;
    if (requests.split(',').includes('on')) set('requests', 'FAILED', `${name} asked for one.`);
    if (requests.split(',').includes('off') && !requested.has(name)) {
      requested.add(name);
      render();
    }
    if (!documents[name]) {
      documents[name] = rest;
      if (rest['matchMedia()'] !== 'false,true') set('observe', 'FAILED', `${name}: matchMedia() doesn't say ${off}.`);
      return;
    }
    for (const [what, value] of Object.entries(rest)) {
      if (value === documents[name][what]) continue;
      if (documents[name][what] !== undefined) set('observe', 'FAILED', `${name}: ${what} changed.`);
      documents[name][what] = value;
    }
  }

  // ---- The tests ----
  const KEY = `painted-codes ${location.pathname}`;
  let saved = {};
  if (remember) try { saved = JSON.parse(sessionStorage.getItem(KEY)) ?? {}; } catch {}
  const save = () => { if (remember) try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(tests.map(({ index, step }) => [index, step])))); } catch {} };
  const tests = [...document.querySelectorAll('.test')].map((section, index) => {
    const inputs = [...section.querySelectorAll('input[data-code]')];
    inputs.forEach((input, i) => Object.assign(input, { size: 12, autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, ariaLabel: `Test ${index + 1}, step ${i + 1}: the codes` }));
    const verdict = document.createElement('div');
    verdict.innerHTML = `<p class="progress"></p><p><button type="button" class="pass">Pass</button> <button type="button" class="fail">Fail</button> <span class="result" role="status"></span></p>`;
    section.append(verdict);
    const test = { index, section, inputs, step: Math.min(saved[index] ?? 0, inputs.length), captures: [], failed: '', back: false };
    for (const id of ['pass', 'fail']) verdict.querySelector(`.${id}`).onclick = () => { verdict.querySelector('.result').textContent = `Result: ${id.toUpperCase()}`; };
    return test;
  });
  const live = ({ captures }) => captures.filter(({ track }) => track.readyState === 'live');
  const all_requested = () => requested.size === NAMES.length || location.protocol === 'file:'; // Browsers don't report requests for local files.
  function render() {
    for (const { item, state, why, text } of Object.values(checks)) item.textContent = `${known ? state : 'not checked'}: ${text} ${why}`;
    const wrong = Object.values(checks).some(({ state }) => state === 'FAILED');
    for (const test of tests) {
      const { section, inputs, step, failed } = test;
      const $$ = (selector) => section.querySelector(selector);
      const possible = known && (can_share || !$$('.share') || 'recording' in section.dataset);
      inputs.forEach((input, i) => { input.disabled = !possible || i !== step; });
      for (const button of section.querySelectorAll('.share, .stop')) button.disabled = !known || !can_share;
      $$('.pass').disabled = !possible || wrong || !!failed || step < inputs.length || !all_requested();
      $$('.fail').disabled = !possible;
      const frames = test.captures.reduce((sum, capture) => sum + capture.frames, 0);
      $$('.progress').textContent = !known ? '' : !possible ? 'This browser can\'t share anything with a page, so skip this test.'
        : failed ? `FAILED: ${failed}` : `${step === inputs.length ? 'Every step is right.' : `Steps that are right: ${step} of ${inputs.length}.`}${frames ? ` The ${frames} captured frames that show this page all have the right color, from the first one.` : ''}`;
    }
  }
  const state = (text) => { $('state').textContent = text; };

  // Compares what the tester typed with the codes that a correct browser paints.
  function typed(test, complain = true) {
    const input = test.inputs[test.step];
    const text = input?.value.toUpperCase().replace(/[^A-Z0-9]/g, '') ?? '';
    if (text.length < 6 || test.failed) return;
    const { code: value, capture, after } = input.dataset;
    if (text !== expected(value)) {
      if (!complain) return;
      state(text === expected(value === 'on' ? 'off' : 'on') ? `Those are the codes for "${say(value === 'on' ? 'off' : 'on')}". If "${say(value)}" is right now, press "Paint again" and read them once more. If they stay, this is a failure: press Fail.`
        : 'A correct browser doesn\'t paint those codes. Read them again, in the order 1, 2, 3. If they are right, or a sample shows none, this is a failure: press Fail.');
      return;
    }
    const running = live(test);
    if (capture === 'none' && running.length) return state('The codes are right, but this page is still sharing. End that, and type the codes that are there then.');
    if (capture && capture !== 'none' && can_share) {
      const fitting = running.filter(({ surface }) => capture === 'any' || !surface || surface === capture);
      if (!fitting.length) return state(running.length ? 'The codes are right, but you shared something else than this step asks for. Stop, and share again.' : 'The codes are right, but nothing is shared. Press the button of this step, and type them again.');
      if ('frames' in test.section.dataset && !fitting.some(({ frames }) => frames)) return state('The codes are right. The script is looking for the strip of squares in the captured video. If this message stays, make sure that nothing covers the top left corner of this page.');
    }
    if (after === 'away' && !test.back) return state('The codes are right, but you didn\'t leave this page. Switch to another tab, wait 5 seconds, come back, click in this page, and type the codes that are there then.');
    log(`test ${test.index + 1}, step ${test.step + 1}: you saw the codes for "${say(value)}", in all three documents`);
    test.step++;
    test.back = false;
    input.value = '';
    new_codes();
    save();
    render();
    const next = test.inputs[test.step];
    state(next ? `Test ${test.index + 1}: step ${test.step} is right. The samples have new codes. Go on with step ${test.step + 1}.` : `Test ${test.index + 1}: every step is right. If everything looked right too, press Pass.`);
    next?.focus({ preventScroll: true });
  }
  for (const test of tests) for (const input of test.inputs) input.oninput = () => typed(test);

  // ---- Captures that this page starts ----
  let beacon = null;
  let quiet_until = 0; // For a second after the page is resized or shown, sizes and other captures than the tab's can still change.
  async function share(test, surface) {
    if ('frames' in test.section.dataset && !beacon) {
      beacon = new Beacon();
      const swatch = Object.assign(document.createElement('div'), { className: 'swatch' });
      document.documentElement.append(beacon.strip, swatch);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))); // So that the first captured frame can show them.
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: surface === 'other' ? 'browser' : surface, resizeMode: 'none', width: { ideal: 4096 }, height: { ideal: 4096 } },
        ...(surface === 'browser' ? { preferCurrentTab: true, selfBrowserSurface: 'include' } : { selfBrowserSurface: surface === 'other' ? 'exclude' : 'include' }),
      });
    } catch (error) {
      log(`nothing is shared: ${error.message}`);
      return;
    }
    const [track] = stream.getVideoTracks();
    const capture = { track, surface: track.getSettings().displaySurface, frames: 0 };
    test.captures.push(capture);
    log(`test ${test.index + 1}: sharing started: ${capture.surface ?? 'unknown surface'}`);
    track.addEventListener('ended', () => log('sharing ended'));
    const video = document.createElement('video');
    video.muted = true;
    $('preview').srcObject = video.srcObject = stream;
    for (const element of [video, $('preview')]) element.play().catch(() => {});
    if (!('frames' in test.section.dataset)) return;
    // Every frame until the capture ends, also while the page is hidden.
    const look = () => {
      if (test.failed || track.readyState !== 'live' || !video.videoWidth || (capture.surface !== 'browser' && Date.now() < quiet_until)) return;
      const frame = new CapturedFrame(video, { anywhere: true });
      const pixel = frame.number === null ? null : frame.pixel(192, 16);
      if (!pixel) return;
      const [r, g, b] = pixel;
      // Any other color is something that covers the page, such as another window.
      if (r > 180 && g < 90 && b < 90) test.failed ||= `Captured frame ${capture.frames + 1} shows the page as if it weren't captured.`;
      else if (b > 180 && r < 90 && g < 90) capture.frames++;
      if (test.failed) log(test.failed);
      render();
    };
    const each = () => {
      look();
      if (track.readyState !== 'live') return;
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(each);
      else requestAnimationFrame(each);
    };
    each();
    const timer = setInterval(() => {
      if (track.readyState !== 'live') clearInterval(timer);
      else if (document.visibilityState === 'hidden') look();
    }, 500);
  }
  for (const test of tests) {
    for (const button of test.section.querySelectorAll('.share')) button.onclick = () => share(test, button.dataset.surface);
    for (const button of test.section.querySelectorAll('.stop')) {
      button.onclick = () => {
        for (const { track } of live(test)) {
          track.stop();
          log('you stopped sharing');
        }
      };
    }
  }

  new_codes();
  render();
  document.querySelector('.repaint').disabled = !known;
  if (!known) {
    state('This browser doesn\'t know the media feature, so it can\'t pass a test here. The buttons are disabled.');
    return;
  }
  document.querySelector('.repaint').onclick = repaint;
  if (remember) {
    document.querySelector('.restart').onclick = () => {
      try { sessionStorage.removeItem(KEY); } catch {}
      location.reload();
    };
  }
  addEventListener('message', ({ data, source }) => {
    if (source !== cross.contentWindow) return;
    if (data === 'ready') show_codes();
    else if (Date.now() >= quiet_until) compare(NAMES[1], data);
  });
  for (const query of queries) matchMedia(query).addEventListener('change', () => set('observe', 'FAILED', `This page: a change event for ${query === on ? when[0] : when[1]}.`));
  for (const type of ['transitionrun', 'animationstart']) document.addEventListener(type, ({ target }) => { if (target.closest('.sample, .x, .swatch')) set('observe', 'FAILED', `This page: ${type} fired.`); });
  // A browser can say that a captured tab is visible while another tab is in front of it, so losing the focus counts too.
  let left = null;
  const leave = () => { left ??= Date.now(); };
  const come_back = () => {
    if (left !== null && Date.now() - left > 3000) for (const test of tests) test.back = true;
    left = null;
  };
  addEventListener('blur', leave);
  addEventListener('focus', come_back);
  document.addEventListener('visibilitychange', () => {
    log(`the page is ${document.visibilityState}`);
    if (document.visibilityState === 'hidden') return leave();
    quiet_until = Date.now() + 1000;
    come_back();
  });
  addEventListener('resize', () => {
    quiet_until = Date.now() + 1000;
    for (const seen of Object.values(documents)) for (const what of ['the size of a box', 'computed style']) delete seen[what]; // Which has widths.
  });
  setInterval(() => {
    for (const test of tests) typed(test, false);
    if (Date.now() < quiet_until) return;
    compare(NAMES[0], observe(window, queries, run));
    if (no_script.contentDocument?.title === 'frame') compare(NAMES[2], observe(no_script.contentWindow, queries, run));
  }, 250);
}
