// Shared by the manual tests. Load fixture.js and helpers.js first.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script
// checks what it can: that the browser has the note element and the float values (assert_presentations_supported()),
// and that each note of the step with data-expect="popover", "sidenote" or "footnote" is shown that way; data-in has the
// id of the paragraph it was written in. Without the feature a step could look right by accident (a screen reader
// reads the note's text, find-in-page finds it, and it is printed), so the step then fails at once, saying what is
// missing, and its Pass and Fail buttons are disabled.
'use strict';

function assert_step_ready(step) {
  const notes = [...step.querySelectorAll('note[data-expect]')];
  assert_greater_than(notes.length, 0, 'precondition: the step has a note to check');
  for (const note of notes) {
    const paragraph = document.getElementById(note.dataset.in);
    assert_true(isDrawn(paragraph), `precondition: the paragraph the note was written in (#${note.dataset.in}) is shown`);
    if (note.dataset.expect === 'popover') {
      assert_false(isDrawn(note), 'precondition: the step\'s popover note is hidden until it is shown (#popover-presentation)');
    } else if (note.dataset.expect === 'sidenote') {
      assert_true(isDrawn(note), 'precondition: the step\'s sidenote is shown (#sidenote-presentation)');
      assert_greater_than_equal(box(note).left, box(paragraph).right, 'precondition: the step\'s sidenote is in the margin (#sidenote-presentation)');
    } else {
      assert_true(isDrawn(note), 'precondition: the step\'s footnote is shown (note element #footnote-presentation)');
      assert_greater_than_equal(box(note).top, box(paragraph).bottom - 1, 'precondition: the step\'s footnote is in its notes area, below the text (note element #footnote-presentation)');
    }
  }
}

window.addEventListener('load', async () => {
  let missing = null;
  try {
    await rendered();
    await assert_presentations_supported();
  } catch (error) {
    missing = error;
  }
  for (const step of document.querySelectorAll('.step')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = missing;
    try {
      if (!precondition) assert_step_ready(step);
    } catch (error) {
      precondition = error;
    }
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    const answer = new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
    answer.catch(() => {});
    step.append(pass, fail);
    if (precondition) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      const why = document.createElement('p');
      why.className = 'precondition';
      why.textContent = `Failed before you could check it: ${precondition.message}`;
      step.append(why);
    }
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
  done();
});
