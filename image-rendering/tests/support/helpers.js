// Shared by the image-rendering testharness tests. Each assertion message says what the spec expects and which section
// says so: "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/image-rendering/spec/.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

const computed = (element, pseudo) => getComputedStyle(element, pseudo).imageRendering;

// Positive precondition: the element computes to the value that the subtest gave it, which has a filter keyword or an
// `in` clause, so a browser without the feature, which drops the value, fails here.
function assert_filter_active(element, expected, what) {
  assert_equals(computed(element), expected, `${what}: it should compute to ${expected}, as given (#property; precondition)`);
}

// For the manual page: each element with data-step gets Pass and Fail buttons and a promise_test named by its
// heading. checks[step] runs first and throws when the step's precondition fails (the browser has no filter keywords,
// or the step's value doesn't reach its element); the step then fails at once and its buttons are disabled, since a
// browser's own choice of filter could otherwise look right.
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
