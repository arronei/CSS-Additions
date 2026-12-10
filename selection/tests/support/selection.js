// Helpers for the selection property tests. Load after testharness.js, and for trusted input after testdriver.js,
// testdriver-vendor.js, and testdriver-actions.js.
'use strict';

const SHIFT = '';
const ARROW_LEFT = '';
const ARROW_RIGHT = '';
const BACKSPACE = '';

const index_of = (node) => Array.prototype.indexOf.call(node.parentNode.childNodes, node);

// A point in the viewport a fraction of the way across an element's first box, halfway down it.
function point_in(element, fraction) {
  const box = element.getClientRects()[0];
  return [Math.round(box.left + box.width * fraction), Math.round(box.top + box.height / 2)];
}

// Trusted pointer input.
const click_at = ([x, y]) => new test_driver.Actions().pointerMove(x, y).pointerDown().pointerUp().send();
const double_click_at = ([x, y]) => new test_driver.Actions()
  .pointerMove(x, y).pointerDown().pointerUp().pointerDown().pointerUp().send();
const drag = ([x1, y1], [x2, y2]) => new test_driver.Actions()
  .pointerMove(x1, y1).pointerDown()
  .pointerMove(Math.round((x1 + x2) / 2), Math.round((y1 + y2) / 2))
  .pointerMove(x2, y2).pointerUp().send();

// Trusted keys pressed together, such as press(SHIFT, ARROW_RIGHT).
function press(...keys) {
  let actions = new test_driver.Actions();
  for (const key of keys) actions = actions.keyDown(key);
  for (const key of [...keys].reverse()) actions = actions.keyUp(key);
  return actions.send();
}

// Lets queued selectionchange events and rendering happen.
const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// The number of characters of text between two boundary points, in either order.
function chars_between(a, aOffset, b, bOffset) {
  const range = new Range();
  range.setStart(a, aOffset);
  if (range.comparePoint(b, bOffset) < 0) {
    range.setStart(b, bOffset);
    range.setEnd(a, aOffset);
  } else {
    range.setEnd(b, bOffset);
  }
  return range.toString().length;
}

// Asserts that a boundary point is at the start or the end of an element: no text lies between them.
function assert_at_edge(node, offset, element, edge, description = '') {
  const at = edge === 'start' ? index_of(element) : index_of(element) + 1;
  assert_equals(chars_between(node, offset, element.parentNode, at), 0, `${description} at the ${edge} of the element`);
}

// Clears the selection when a test ends.
function clear_selection(t) {
  t.add_cleanup(() => getSelection().removeAllRanges());
}
