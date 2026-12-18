// Shared by the visibility-visually-hidden tests. Each assertion message says what the spec expects and which section
// says so: "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/visibility-visually-hidden/spec/.
//
// The tests set `visibility: visually-hidden` with classes in a style sheet in the page, not in style attributes of
// the fixtures, so that every subtest checks the value the same way.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html, parent = document.body) {
  const container = document.createElement('div');
  container.innerHTML = html;
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  if (el === document.body) return 'the body';
  if (el === document.documentElement) return 'the root element';
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}>`;
}

const center = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};

// The elements at a point of the viewport that are el or inside it. The point must be in the viewport, where
// elementsFromPoint() can find anything at all, so that "nothing is hit" can't pass because the point is outside.
function hits_at(el, x, y, what) {
  assert_true(x >= 0 && y >= 0 && x < innerWidth && y < innerHeight,
    `${what}: the point checked (${x}, ${y}) should be inside the viewport, or the hit test would prove nothing`);
  return document.elementsFromPoint(x, y).filter((hit) => el.contains(hit));
}

// The element is rendered and is a box that can't be hit: the two things every visually hidden box is
// (#visually-hidden-boxes). In a browser without the value, the declaration is dropped, the element is painted and
// hit like any other, and this fails.
function assert_rendered_not_hit(el, what) {
  assert_not_equals(getComputedStyle(el).display, 'none', `${what}: should be rendered (precondition)`);
  assert_greater_than(el.getClientRects().length, 0,
    `${what}: should generate a box: a visually hidden box is hidden from sight, not removed (#visually-hidden-boxes)`);
  const hits = hits_at(el, ...center(el), what);
  assert_equals(hits.length, 0,
    `${what}: nothing of it should be hit at its own center, since a visually hidden box behaves as if it had ` +
    `pointer-events: none (#visually-hidden-boxes); hit ${hits.map(describe).join(', ')}`);
}

// Positive precondition for a visually hidden root that isn't a structural root and has no author position: it
// computes to position: absolute (#layout), is rendered, and can't be hit (#visually-hidden-boxes). In a browser
// without the value this fails, so a later "is hidden", "is unchanged" or "has no effect" assertion can't pass
// there by accident.
function assert_visually_hidden_root(el, what, position = 'absolute') {
  assert_equals(getComputedStyle(el).position, position,
    `${what}: a visually hidden root with no author position should compute to position: ${position} (#layout)`);
  assert_rendered_not_hit(el, what);
}

// The usual layout of a fixture, for messages.
const rect_text = (r) => `${r.left},${r.top} ${r.width}×${r.height}`;

// Waits for a number of animation frames.
const frames = (n = 1) => new Promise((resolve) => {
  const step = () => (--n <= 0 ? resolve() : requestAnimationFrame(step));
  requestAnimationFrame(step);
});

// For the manual tests, whose targets may be anywhere on a long page: the element is rendered, and it is a visually
// hidden root or inside one, by its computed visibility and the root's computed position. Without the value, the
// declaration is dropped and this fails.
function assert_in_visually_hidden_root(el, what) {
  assert_greater_than(el.getClientRects().length, 0, `${what}: should be rendered, with a box (#visually-hidden-boxes)`);
  let root = null;
  for (let node = el; node; node = node.parentElement) {
    if (getComputedStyle(node).visibility === 'visually-hidden' &&
        (!node.parentElement || getComputedStyle(node.parentElement).visibility !== 'visually-hidden')) {
      root = node;
      break;
    }
  }
  assert_not_equals(root, null, `${what}: should be a visually hidden root or inside one (#the-value)`);
  assert_greater_than(root.getClientRects().length, 0, `${what}: its root should be rendered, with a box`);
  assert_in_array(getComputedStyle(root).position, ['absolute', 'fixed'],
    `${what}: its root should be out of the flow (#layout)`);
}

// Turns each .step[data-step] of a manual test into a subtest with Pass and Fail buttons. Before the buttons work,
// the step's check (a function in checks, by data-step) runs; if it throws, as it does in a browser without the
// feature, where "no match" or "nothing shows" would look right, the step fails at once and its buttons are disabled.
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
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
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
