// Shared by the outline-radius tests. Each assertion message says what the spec expects and which section says so:
// "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/outline-radius/spec/.
//
// In a browser without the feature, outline-radius is an unknown property: every declaration of it is dropped, and
// getComputedStyle() has no outlineRadius. A subtest that asserts that something doesn't change first proves, in the
// same subtest, that the declaration it sets reaches the element (assert_outline_radius_active()), so it fails in a
// browser without the feature.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html, parent = document.body) {
  const container = document.createElement('div');
  container.innerHTML = html;
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

// Positive precondition: the element's computed outline-radius is the value the subtest set, so the property is
// parsed, cascaded, and computed (#property). Without the feature it is undefined, and this fails.
function assert_outline_radius_active(el, expected, what) {
  assert_equals(getComputedStyle(el).outlineRadius, expected,
    `${what}: the computed outline-radius should be ${expected}, the value set on it (#property; precondition)`);
}

// Waits for two frames, so that style, layout, and paint reflect the latest change.
async function frames(n = 2) {
  for (let i = 0; i < n; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  if (el === document.body) return 'the body';
  if (el === document.documentElement) return 'the root element';
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}>`;
}

// The topmost element at a point of the viewport. The point must be in the viewport, where elementFromPoint() can
// find anything at all, so that a check of what is hit can't pass because the point is outside.
function hit_at(x, y, what) {
  assert_true(x >= 0 && y >= 0 && x < innerWidth && y < innerHeight,
    `${what}: the point checked (${x}, ${y}) should be inside the viewport, or the hit test would prove nothing`);
  return document.elementFromPoint(x, y);
}

// For the manual page: each element with data-step gets Pass and Fail buttons and a promise_test named by its
// heading. checks[step] runs first and throws when the step's precondition fails (the browser has no outline-radius,
// or the step's rule doesn't reach its element); the step then fails at once and its buttons are disabled, since an
// outline without the feature could otherwise look right.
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
      pass.addEventListener('click', () => { answered('pass'); resolve(); });
      fail.addEventListener('click', () => { answered('fail'); reject(new Error('the tester saw a different result than the step describes')); });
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
