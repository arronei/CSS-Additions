// Shared by the z-index (relative stacking) tests. Each assertion message says what the spec expects and which section
// says so: "<what>: <expectation> (#<section>)", followed by the paint order seen.
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/z-index/spec/.
//
// The spec doesn't say what getComputedStyle() returns for a used level, so the tests that check levels read the paint
// order with document.elementsFromPoint(), which lists the boxes at a point from the top down: hit testing follows
// the stack levels, as the spec says (#interaction). In a browser without the feature, every declaration of the new
// values is dropped, so the box is z-index: auto. A subtest that asserts that a value ends up auto, or has no effect,
// first proves in the same subtest that the feature is active (assert_relative_stacking_active(), or a control box in
// its own fixture that only the feature can put where it is), so it fails in a browser without the feature.
//
// The subtests added with these helpers are promise_tests that check after the page's load event and two animation
// frames, so that style and painting are up to date; the spec's levels hold at any time, so this is no weaker.
'use strict';

const helperStyle = document.createElement('style');
helperStyle.textContent = `
  .zr-stage { position: absolute; isolation: isolate; }
  .zr-stage .box, .zr-probe b { position: absolute; inset: 0; }
  .zr-probe { position: absolute; left: 700px; top: 0; width: 40px; height: 40px; isolation: isolate; }
`;
document.head.append(helperStyle);

const loaded = new Promise((resolve) => {
  if (document.readyState === 'complete') resolve();
  else addEventListener('load', () => resolve(), { once: true });
});

// Waits for a number of animation frames.
const frames = (n = 2) => new Promise((resolve) => {
  const step = () => (--n <= 0 ? resolve() : requestAnimationFrame(step));
  requestAnimationFrame(step);
});

// Waits for the load event and then for two frames, so that style and painting are up to date.
async function rendered() {
  await loaded;
  await frames(2);
}

// Adds an isolated stage (its own stacking context, a 100×100 box by default) holding the HTML, for the length of one
// subtest, and returns a lookup by id. Every element with class "box" fills the stage, so they all overlap.
function stage(t, html, { left = 0, top = 0, width = 100, height = 100, isolate = true, parent = document.body } = {}) {
  const el = document.createElement('div');
  el.className = 'zr-stage';
  Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
  if (!isolate) el.style.isolation = 'auto';
  el.innerHTML = html;
  parent.append(el);
  t.add_cleanup(() => { el.remove(); });
  const $ = (id) => el.querySelector(`#${id}`) ?? el.shadowRoot?.getElementById?.(id);
  $.stage = el;
  return $;
}

// The ids of the elements at a point of the viewport, from the top down (an element without an id is "-").
function paint_order(x, y) {
  assert_true(x >= 0 && y >= 0 && x < innerWidth && y < innerHeight,
    `the point checked (${x}, ${y}) should be inside the viewport, or the paint order there would prove nothing`);
  return document.elementsFromPoint(x, y).map((el) => el.id || '-');
}

// Asserts that `upper` paints above `lower` in an order from paint_order().
function assert_above(order, upper, lower, expectation) {
  const a = order.indexOf(upper);
  const b = order.indexOf(lower);
  assert_true(a !== -1 && b !== -1 && a < b, `${expectation}; from the top: ${order.join(', ')}`);
}

// Asserts the whole order of the listed ids, from the top down, ignoring the other elements at the point.
function assert_order(order, ids, expectation) {
  assert_array_equals(order.filter((id) => ids.includes(id)), ids, `${expectation}; from the top: ${order.join(', ')}`);
}

// Positive precondition: the browser implements top-most and stack() (#extremes, #relative). It builds a small stage
// out of the way of the subtests (at 700, 0: near the top, so a short viewport still holds it; fixtures stay clear of
// it): a box at 2 named --zr-probe, a top-most box (so 5), stack(--zr-probe, 2) (so 4), and a box at 3, in that tree
// order. Without the feature the top-most and stack()
// boxes are auto and paint under the boxes at 2 and 3. The named box comes first in tree order, so the probe doesn't
// depend on how a later reference is found (that is tested on its own).
const PROBE_HTML = '<b id="zr-two" style="z-index: 2; anchor-name: --zr-probe"></b><b id="zr-top" style="z-index: top-most"></b>' +
  '<b id="zr-rel" style="z-index: stack(--zr-probe, 2)"></b><b id="zr-three" style="z-index: 3"></b>';

async function assert_relative_stacking_active() {
  const el = document.createElement('div');
  el.className = 'zr-probe';
  el.innerHTML = PROBE_HTML;
  document.body.append(el);
  try {
    await frames(2);
    const order = paint_order(720, 20);
    assert_order(order, ['zr-top', 'zr-rel', 'zr-three', 'zr-two'],
      'precondition: top-most should paint above every other box, and stack(--zr-probe, 2) two levels above the box at 2, ' +
      'over the box at 3 (#extremes, #relative)');
  } finally {
    el.remove();
  }
}

// The same, for the synchronous subtests that existed before the helpers: it checks without waiting for a frame.
function assert_relative_stacking_active_now() {
  const el = document.createElement('div');
  el.className = 'zr-probe';
  el.innerHTML = PROBE_HTML;
  document.body.append(el);
  try {
    const order = paint_order(720, 20);
    assert_order(order, ['zr-top', 'zr-rel', 'zr-three', 'zr-two'],
      'precondition: top-most should paint above every other box, and stack(--zr-probe, 2) two levels above the box at 2, ' +
      'over the box at 3 (#extremes, #relative)');
  } finally {
    el.remove();
  }
}

// Asserts that a box ended up with a used z-index of auto, not an integer: it is no stacking context. The box holds a
// child at z-index: 5, and a later sibling at z-index: 3 overlaps both. With auto, the child takes part in the outer
// stacking context at 5 and paints above the sibling, and the box itself paints at level 0, below the sibling. With
// any integer the box is a stacking context and holds the child: at 3 or less both paint below the sibling, and above
// 3 both paint above it.
function assert_used_auto(order, box, child, sibling, why) {
  assert_above(order, child, sibling,
    `${why}: the value should be auto, so ${box} is no stacking context and its child at 5 paints above the sibling at 3`);
  assert_above(order, sibling, box, `${why}: the value should be auto, so ${box} paints at level 0, below the sibling at 3`);
}

// The largest and least z-index integers this browser supports (#clamping): a larger integer computes to them.
function supported_range() {
  const el = document.createElement('div');
  el.style.position = 'absolute';
  document.body.append(el);
  el.style.zIndex = '99999999999999999999';
  const max = Number(getComputedStyle(el).zIndex);
  el.style.zIndex = '-99999999999999999999';
  const min = Number(getComputedStyle(el).zIndex);
  el.remove();
  assert_greater_than_equal(max, 2147483647, 'the browser should support z-index up to at least 2147483647 (#clamping)');
  assert_less_than_equal(min, -2147483647, 'the browser should support z-index down to at least -2147483647 (#clamping)');
  return { max, min };
}
