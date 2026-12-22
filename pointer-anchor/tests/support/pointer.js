// Helpers for the position-anchor: pointer tests. Load after testharness.js, testdriver.js, testdriver-vendor.js, and
// testdriver-actions.js.
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/pointer-anchor/spec/. Each assertion message says
// what the spec expects and which section says so.
//
// The state these tests drive is the document's: its last pointer position, its triggering interaction, and whether
// the pointer is resting (#last-position, #input). It lasts from one subtest to the next, and a click or a key press
// stays the current triggering interaction for as long as the window has the transient activation it gave (a few
// seconds). So a subtest that needs a resting pointer and no current interaction calls rest_at(), and one that needs
// no pointer at all calls forget_pointer(), instead of relying on what the subtests before it did.
'use strict';

// Trusted pointer input at a point in the viewport.
const move_to = (x, y) => new test_driver.Actions().pointerMove(x, y).send();
const click_at = (x, y) => new test_driver.Actions().pointerMove(x, y).pointerDown().pointerUp().send();

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Asserts that an element's border box has its top-left corner at a point in the viewport.
function assert_corner_at(element, x, y, description = '') {
  const rect = element.getBoundingClientRect();
  assert_approx_equals(rect.left, x, 1, `${description} left`);
  assert_approx_equals(rect.top, y, 1, `${description} top`);
}

// Hides every open popover when the test ends.
function close_popovers(t) {
  t.add_cleanup(() => document.querySelectorAll(':popover-open').forEach((popover) => popover.hidePopover()));
}

// ------------------------------------------------------------------------------------------------------------------
// Added with REQUIREMENTS.md. The helpers above are unchanged.

// Where the last trusted pointermove of this document was, so that rest_at() can move far enough from it.
let last_move = { x: 0, y: 0 };
addEventListener('pointermove', (event) => {
  if (event.isTrusted) last_move = { x: event.clientX, y: event.clientY };
}, { capture: true, passive: true });

// Waits until the window has no transient activation, for at most `limit` milliseconds. A key press or a click is the
// current triggering interaction for as long as the activation it gave lasts (#input).
async function activation_ends(limit = 8000) {
  const start = performance.now();
  while (navigator.userActivation?.isActive) {
    if (performance.now() - start > limit) throw new Error('transient activation lasted longer than expected');
    await new Promise((resolve) => step_timeout(resolve, 50));
  }
}

// A key press, Shift, which is a keyboard event: it becomes the triggering interaction with no point, and the pointer
// stops resting (#input). Once it is no longer current, a box shown with no new pointer input isn't pointer-initiated.
// It is no longer current once its dispatch has ended and the window has no transient activation that began with it
// or later; this waits for the activation to end (Chromium gives none for Shift, but HTML allows it), and then a
// moment more, as a person would take before doing anything else. rest_at() relies on Shift giving no activation:
// then it takes a moment unless an earlier click's activation still lasts; in a browser that gives Shift activation,
// every rest_at() would wait for the whole of it (about 5 seconds), and a subtest that calls rest_at() while a
// transition runs checks afterwards that the transition is still running.
async function forget_pointer(element = document.body) {
  await test_driver.send_keys(element, '\uE008');
  await activation_ends();
  await new Promise((resolve) => step_timeout(resolve, 100));
}

// Leaves the pointer resting at (x, y), with no current triggering interaction: a key press, as forget_pointer(), and
// then a move far away (more than 300px, well past the user-agent-defined distance of #input) and one to the point.
// A box shown after this is pointer-initiated with (x, y) as its initiating point, by the third case of #input.
async function rest_at(x, y) {
  await forget_pointer();
  const far = { x: last_move.x < 400 ? 760 : 20, y: last_move.y < 300 ? 560 : 20 };
  await move_to(far.x, far.y);
  await move_to(x, y);
}

// Asserts that an element's border box has its top-left corner at (x, y) in the viewport, with a message that says
// what the spec expects.
function assert_corner(element, x, y, expectation) {
  const rect = element.getBoundingClientRect();
  assert_approx_equals(rect.left, x, 1, `${expectation}: the left edge`);
  assert_approx_equals(rect.top, y, 1, `${expectation}: the top edge`);
}

// The id of the element that hit testing finds at a point of the viewport ('' for an element without one).
const hit = (x, y) => document.elementFromPoint(x, y)?.id ?? null;

// Whether hit testing finds the element at the center of its border box. A box that position-visibility hides isn't
// hit tested, though it keeps its geometry.
function hit_testable(element) {
  const rect = element.getBoundingClientRect();
  return document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2) === element;
}

// The keyword for anchor-valid: the CSS Anchor Positioning spec renamed anchors-valid, and allows the old name as an
// alias, so either is accepted.
const ANCHOR_VALID = CSS.supports('position-visibility', 'anchor-valid') ? 'anchor-valid' : 'anchors-valid';
const ANCHOR_VISIBLE = CSS.supports('position-visibility', 'anchor-visible') ? 'anchor-visible' : 'anchors-visible';

// The used left and top of an absolutely positioned box, in its containing block, as getComputedStyle() resolves them.
const used_offset = (element, pseudo) => {
  const style = getComputedStyle(element, pseudo);
  return [parseFloat(style.left), parseFloat(style.top)];
};

// For the manual test: turns each element with data-step into a subtest that a person answers with Pass or Fail. The
// step's check runs first; if it throws, the step fails at once and its buttons are disabled, because what a person
// sees could look right for the wrong reason (for example, a box that is where the step says only because the browser
// dropped position-anchor: pointer and anchored it to its invoker).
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
