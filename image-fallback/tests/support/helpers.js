// Shared by the ::fallback tests. Each assertion message says what the spec expects and which section says so:
// "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/image-fallback/spec/.
//
// The tests measure boxes in Ahem (/fonts/ahem.css), where every glyph, and the space, is a square as wide as the font
// size: in `font: 20px/1 Ahem`, "abc" is 60px wide and 20px tall. A failed image whose only content is a ::fallback box
// is as wide as that box, so the width of the image says what ::fallback drew.
//
// In a browser without the feature, ::fallback is an invalid selector, so every rule for it is dropped, and the browser
// draws its own icon and the alt text. A subtest that asserts that something isn't generated, doesn't apply, or doesn't
// change first proves, in the same subtest, that ::fallback is generated and styled for a failed image
// (assert_fallback_active(), or a measurement of the element itself), so it fails without the feature.
'use strict';

// An image that loads: a 4 by 4 pixel SVG.
const GOOD = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%224%22%20height=%224%22/%3E';
// An image that loads: 40 by 30 pixels, for content: url().
const GOOD_40 = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2240%22%20height=%2230%22/%3E';
// An image that loads: 10 by 20 pixels, an author's icon for ::fallback.
const ICON = 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2210%22%20height=%2220%22/%3E';

// A URL that fails to load (404), new each time, so no request shares another's cached result.
let missing_count = 0;
const missing = () => `support/does-not-exist.png?${Date.now()}-${++missing_count}`;

// The probe: the only content of a failed image of this class is a 37px by 11px ::fallback box. No other rendering of
// an image gives that width.
const PROBE_WIDTH = 37;
document.head.append(Object.assign(document.createElement('style'), {
  textContent: '.fallback-probe { font: 20px/1 Ahem; }\n' +
    '.fallback-probe::fallback { content: ""; display: inline-block; width: 37px; height: 11px; }',
}));

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html, parent = document.body) {
  const container = document.createElement('div');
  container.innerHTML = html;
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

// Resolves with the type of the first of these events that el fires: load or error, by default.
function next_event(el, types = ['load', 'error']) {
  return new Promise((resolve) => {
    for (const type of types) el.addEventListener(type, (event) => resolve(event.type), { once: true });
  });
}

// Waits until Ahem has loaded and two frames have been drawn, so layout reflects the fonts and the images.
async function rendered() {
  await document.fonts.load('20px Ahem');
  await document.fonts.ready;
  for (let i = 0; i < 2; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// Loads an image URL, so that a content: url() or ::fallback content that names it has it, then waits for a frame.
async function preload(url) {
  const image = new Image();
  image.src = url;
  await image.decode().catch(() => {});
  await rendered();
}

// Waits for each element (an img, an image button, or an object) to fire the event its entry names, 'error' or 'load',
// and then for layout. Listen before anything else is awaited: an event that fires first is missed.
async function settle(...entries) {
  const events = entries.map(([el]) => next_event(el));
  const types = await Promise.all(events);
  entries.forEach(([el, expected], i) => assert_equals(types[i], expected,
    `precondition: ${describe(el)} should ${expected === 'error' ? 'fail to load' : 'load'}`));
  await rendered();
}

// Waits for an element to fail to load, and for layout.
const failed = (el) => settle([el, 'error']).then(() => el);
// Waits for an element to load, and for layout.
const loaded = (el) => settle([el, 'load']).then(() => el);

const rect = (el) => el.getBoundingClientRect();
const width = (el) => rect(el).width;
const height = (el) => rect(el).height;
const size = (el) => { const r = rect(el); return [r.width, r.height]; };

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  const attrs = ['class', 'alt', 'type', 'loading'].filter((a) => el.hasAttribute(a))
    .map((a) => ` ${a}="${el.getAttribute(a)}"`).join('');
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}${attrs}>`;
}

// Positive precondition: ::fallback parses, and a failed image generates it, styled by a ::fallback rule. Without the
// feature, the rule is dropped and the browser draws its own rendering, which isn't 37px wide.
async function assert_fallback_active(t) {
  assert_true(CSS.supports('selector(::fallback)'), 'precondition: ::fallback should parse (#pseudo)');
  const $ = fixture(t, `<img id="fallback-probe" class="fallback-probe" alt="probe" src="${missing()}">`);
  await failed($('fallback-probe'));
  assert_equals(width($('fallback-probe')), PROBE_WIDTH,
    'precondition: a failed img generates ::fallback, styled by its rule, and is as wide as that box (#when, #box)');
}

// For the manual test: turns each .step[data-step] into a subtest with Pass and Fail buttons; the first press is the
// answer, and disables both. Before the buttons work, the step's check (a function in checks, by data-step) runs; if
// it throws, as it does in a browser without the feature, where the browser's own rendering could look right, the step
// fails at once and its buttons are disabled. Call it once the page has loaded, so its images have loaded or failed.
function run_manual_steps(checks) {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    try {
      checks[step.dataset.step]();
    } catch (error) {
      precondition = error;
    }
    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.textContent = 'Pass';
      fail.textContent = 'Fail';
      const answered = (result) => {
        pass.disabled = fail.disabled = true;
        step.dataset.result = result;
        const note = document.createElement('p');
        note.className = 'answer';
        note.textContent = `You answered: ${result === 'pass' ? 'Pass' : 'Fail'}.`;
        step.append(note);
      };
      pass.onclick = () => { answered('pass'); resolve(); };
      fail.onclick = () => { answered('fail'); reject(new Error('the tester saw a different result than the step describes')); };
      step.append(pass, fail);
      if (precondition) {
        pass.disabled = fail.disabled = true;
        step.dataset.result = 'fail';
        const note = document.createElement('p');
        note.className = 'precondition';
        note.textContent = `Failed before you could check it: ${precondition.message}`;
        step.append(note);
      }
    });
    answer.catch(() => {});
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
}
