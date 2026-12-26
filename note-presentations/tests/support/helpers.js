// Shared by the note presentations tests. Load support/fixture.js first. Each assertion message says what the spec
// expects and which section says so: a bare #anchor is in https://arronei.github.io/CSS-Additions/note-presentations/spec/,
// and "note element #anchor" is in https://arronei.github.io/HTML-Additions/note-element/spec/.
//
// The call and the marker are pseudo-elements, which have no geometry API. So a test that needs to know where one is,
// or how wide it is, puts an element straight before and straight after the place and measures between them. That
// reads the rendering the spec describes, whatever the implementation is.
'use strict';

// Chromium's own test runner leaves links out of the Tab order unless a test asks for them. Browsers on Windows and
// Linux, and Chrome on macOS, have them in it, and these tests count on that.
if (window.testRunner) testRunner.overridePreference('WebKitTabToLinksPreferenceKey', true);

// WebDriver's code points for the keys the tests press.
const Keys = { TAB: '\uE004', ENTER: '\uE007', SHIFT: '\uE008', ESCAPE: '\uE00C', SPACE: ' ' };

// The two preconditions of every subtest, checked first, so that a failure says which of the two is missing:
//
//   Precondition 1 of 2, the note element: a note with no author styles is shown as a footnote, in a notes area below
//   the block it was written in. Without the element, its text is in the middle of the paragraph.
//   Precondition 2 of 2, the float values: @supports (float: sidenote) and (float: popover) matches, which is how the
//   spec says to test for it (#intro). A browser with only the note element drops both values, and leaves the note a
//   footnote.
//
// They are checked on a probe of their own, which is removed again, so that they don't change the test's markup. A
// browser that parses the values and does nothing with them passes both, and fails at the assertions that follow.
async function assert_presentations_supported() {
  const probe = document.createElement('div');
  probe.innerHTML = `
    <style>
      .probe-supports { width: 10px; height: 1px; }
      @supports (float: sidenote) and (float: popover) { .probe-supports { width: 20px; } }
    </style>
    <article><p>Probe.<note>A footnote.</note> More text.</p><footer>End of the probe.</footer></article>
    <div class="probe-supports"></div>`;
  document.body.append(probe);
  try {
    await rendered();
    const [note, footer] = [probe.querySelector('note'), probe.querySelector('footer')];
    assert_true(isDrawn(note) && box(note).top >= box(footer).bottom - 1,
      'precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a <note> with no author styles is not shown as a footnote below its section\'s text (note element #user-agent-styles). This proposal builds on that element;');
    assert_equals(box(probe.querySelector('.probe-supports')).width, 20,
      'precondition 2 of 2, THE NOTE ELEMENT IS HERE BUT THE FLOAT VALUES ARE MISSING: @supports (float: sidenote) and (float: popover) does not match (#intro, #presentations);');
  } finally {
    probe.remove();
    await rendered();
  }
}

// promise_test() with both preconditions checked first.
const presentations_test = (body, name) => promise_test(async (t) => {
  await assert_presentations_supported();
  await body(t);
}, name);

// An ordinary element with the user agent style sheet's rule for the call (note element #user-agent-styles): what a
// call that shows `text` measures.
const like_call = (id, text = '1') => `<span id="${id}" style="vertical-align: super; font-size: smaller; line-height: normal">${text}</span>`;

// An element with no width whose top is the top of the line box it is in (CSS 2, vertical-align: top).
const line_top = (id) => `<span id="${id}" style="display: inline-block; width: 0; height: 1px; vertical-align: top"></span>`;

// The inline-axis distance, in a left-to-right line, between the end of `before` and the start of `after`: the width
// of whatever boxes are between them.
const gap = (before, after) => box(after).left - box(before).right;

// Presses the keys together: press_keys(Keys.TAB), or press_keys(Keys.SHIFT, Keys.TAB). Resolves after a rendering
// update.
async function press_keys(...keys) {
  const actions = new test_driver.Actions();
  for (const key of keys) actions.keyDown(key);
  for (const key of [...keys].reverse()) actions.keyUp(key);
  await actions.send();
  await rendered();
}

// A real click at a point of the viewport. Resolves after a rendering update.
async function click_at(x, y) {
  await new test_driver.Actions().pointerMove(Math.round(x), Math.round(y)).pointerDown().pointerUp().send();
  await rendered();
}

// A real click on the call, which is between `before`, the element straight before the note, and `after`, the one
// straight after it.
function click_call(before, after) {
  assert_greater_than(gap(before, after), 4, 'precondition: a note in the sidenote or popover presentation has a call where it was written, so there is a box between the text before and after it (#presentations)');
  return click_at((box(before).right + box(after).left) / 2, box(before).top + box(before).height * 0.4);
}

// Where script sees focus, as text.
function active() {
  const element = document.activeElement;
  return element === document.body || !element ? 'the body' : element.id ? `#${element.id}` : `<${element.localName}>`;
}

// Focus is on a call or a marker: not on one of the fixture's buttons or links, and not nowhere. (Which of the two,
// the next Tab shows.) What document.activeElement is then is the note element's own matter, and its tests check it.
function assert_on_call_or_marker(description) {
  assert_false(document.activeElement === document.body || ['button', 'a'].includes(document.activeElement?.localName),
    `${description}; focus is on ${active()}`);
}

// The start of a shown popover note's content box, in left-to-right text.
const content_left = (note) => box(note).left + note.clientLeft + parseFloat(getComputedStyle(note).paddingLeft);
