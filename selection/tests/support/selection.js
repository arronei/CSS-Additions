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

// Trusted pointer input. Presses at one spot in quick succession count as a double-click, so each gesture waits
// until the last one is out of the double-click time.
let last_gesture = 0;
async function gesture(actions) {
  const wait = last_gesture + 700 - performance.now();
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  await actions.send();
  last_gesture = performance.now();
}
const click_at = ([x, y]) => gesture(new test_driver.Actions().pointerMove(x, y).pointerDown().pointerUp());
const double_click_at = ([x, y]) => gesture(new test_driver.Actions()
  .pointerMove(x, y).pointerDown().pointerUp().pointerDown().pointerUp());
const drag = ([x1, y1], [x2, y2]) => gesture(new test_driver.Actions()
  .pointerMove(x1, y1).pointerDown()
  .pointerMove(Math.round((x1 + x2) / 2), Math.round((y1 + y2) / 2))
  .pointerMove(x2, y2).pointerUp());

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

// ---------------------------------------------------------------------------------------------------------------------
// Helpers for the requirement tests (REQUIREMENTS.md).

const CONTROL = '\uE009';
const ALT = '\uE00A';
const META = '\uE03D';
const DELETE = '\uE017';
const ARROW_DOWN = '\uE015';
const IS_MAC = /Mac/.test(navigator.platform);
const WORD_KEY = IS_MAC ? ALT : CONTROL; // Held with an arrow key, moves by word.
const COMMAND_KEY = IS_MAC ? META : CONTROL; // Held with A, selects all.

// Adds HTML at the top of the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.prepend(container);
  t.add_cleanup(() => {
    getSelection().removeAllRanges();
    container.remove();
  });
  return (id) => container.querySelector(`#${id}`);
}

// What the selection holds, as text: the stringifier of Selection (#holds).
const held = () => getSelection().toString();
// The same with runs of white space made one space, where the spec doesn't say what separates blocks.
const words_held = () => held().replace(/\s+/g, ' ').trim();

// Makes a selection by script, and lets queued events and rendering happen.
async function select(anchor, anchorOffset, focus, focusOffset) {
  getSelection().setBaseAndExtent(anchor, anchorOffset, focus, focusOffset);
  await frames();
}

// A point just inside the left edge of a character of a text node, so before that character in left-to-right text.
function at_char(text, offset) {
  const range = new Range();
  range.setStart(text, offset);
  range.setEnd(text, offset + 1);
  const box = range.getBoundingClientRect();
  return [Math.ceil(box.left + 1), Math.round(box.top + box.height / 2)];
}

// Preconditions, for subtests that assert that something is unchanged or has no effect: they prove, in the same
// subtest, that this browser implements the value. Each makes a selection by script in a line of its own at the end of
// the page, and then clears the selection.
async function assert_works(html, expected, message) {
  const line = document.createElement('p');
  line.innerHTML = html;
  document.body.append(line);
  try {
    await frames();
    const end = line.querySelector('[data-end]').firstChild;
    await select(line.firstChild, 0, end, end.length - 1);
    assert_equals(held(), expected, `precondition: ${message}`);
  } finally {
    getSelection().removeAllRanges();
    line.remove();
    await frames();
  }
}
const assert_skip_works = () => assert_works('one <span style="selection: skip">two</span><span data-end>three.</span>',
  'one three', 'a selection that starts outside an element with selection: skip leaves it out (#skip)');
const assert_atomic_works = () => assert_works('one <span style="selection: atomic" data-end>two-three</span> four',
  'one two-three', 'a selection that ends inside an atomic unit holds all of it (#holds)');

// Whether a boundary point is inside an element, and not at the very start or end of its text.
function strictly_inside(node, offset, element) {
  if (!element.contains(node)) return false;
  return chars_between(node, offset, element, 0) > 0 &&
    chars_between(node, offset, element, element.childNodes.length) > 0;
}

// Asserts that neither end of a selection a person made is inside a unit, so that it holds the unit whole or not at all.
function assert_whole_or_none(unit, description) {
  const s = getSelection();
  assert_false(strictly_inside(s.anchorNode, s.anchorOffset, unit),
    `${description}: the anchor should be just before or just after the unit, not inside it (#atomic)`);
  assert_false(strictly_inside(s.focusNode, s.focusOffset, unit),
    `${description}: the focus should be just before or just after the unit, not inside it (#atomic)`);
}

// Trusted input with a key held, and three presses in a row.
// Chromium's own test runner can't mix keys and the pointer in one sequence of actions, or keep the pointer down from
// one sequence to the next. There, its eventSender sends the same trusted mouse input.
const shift_click_at = ([x, y]) => gesture(window.eventSender ? { send() {
  eventSender.mouseMoveTo(x, y);
  eventSender.mouseDown(0, ['shiftKey']);
  eventSender.mouseUp(0, ['shiftKey']);
} } : new test_driver.Actions()
  .keyDown(SHIFT).addTick().pointerMove(x, y).pointerDown().pointerUp().addTick().keyUp(SHIFT));
// The parts of a drag that a test looks at while the button is down.
const press_at = ([x, y]) => gesture(window.eventSender ? { send() {
  eventSender.dragMode = false; // Otherwise it holds the moves back until the button is up.
  eventSender.mouseMoveTo(x, y);
  eventSender.mouseDown();
} } : new test_driver.Actions().pointerMove(x, y).pointerDown());
const move_to = async ([x, y]) => (window.eventSender ? eventSender.mouseMoveTo(x, y)
  : new test_driver.Actions().pointerMove(x, y).send());
const release = async () => {
  if (!window.eventSender) return new test_driver.Actions().pointerUp().send();
  eventSender.mouseUp();
  eventSender.dragMode = true;
};
const triple_click_at = ([x, y]) => gesture(new test_driver.Actions().pointerMove(x, y)
  .pointerDown().pointerUp().pointerDown().pointerUp().pointerDown().pointerUp());
