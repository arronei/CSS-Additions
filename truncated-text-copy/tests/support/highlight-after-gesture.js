// Shared by the truncated-text-copy-highlight-* reftests that need a person's gesture: a drag, with real mouse input
// through testdriver, from the first character of el onto the right part of its ellipsis. Its end is then on the
// marker, with the marker flag set (#endpoint). Positive precondition: the drag must end at the truncation point,
// which it doesn't without the feature (it ends inside the hidden run); if it doesn't, the page says so in large red
// text, which no reference has, so the reftest fails. then(el, m) runs after the drag, for the case's own steps, and
// the screenshot is taken once it settles.
'use strict';

function precondition_failed(why) {
  const note = document.createElement('p');
  note.className = 'failed';
  note.textContent = `Precondition failed: ${why}`;
  document.body.append(note);
}

async function highlight_after_gesture(el, then = async () => {}) {
  try {
    const m = markers(el)[0];
    if (!m) return precondition_failed('the line draws no ellipsis');
    const first = characters(el)[0];
    await drag(on_character(first.node, first.offset, 0.1), on_marker(m, 0.8));
    const s = getSelection();
    if (s.focusNode !== m.point[0] || s.focusOffset !== m.point[1]) {
      return precondition_failed('a drag onto the right part of the ellipsis should end at the truncation point (#endpoint)');
    }
    await then(el, m);
  } catch (error) {
    precondition_failed(`${error.name}: ${error.message}`);
  } finally {
    await frame();
    await frame();
    document.documentElement.classList.remove('reftest-wait');
  }
}
