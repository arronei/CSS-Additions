// Shared by the native-picker-size tests. Each assertion message says what the spec expects and which section says
// so: "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/native-picker-size/spec/.
//
// The native picker itself isn't part of the document, and its used size isn't exposed (#unchanged), so most tests read
// the computed style of ::picker(select native) with getComputedStyle(). In a browser without the feature that
// pseudo-element is invalid, and getComputedStyle() returns an empty declaration, so every value is "". A subtest that
// asserts that something doesn't apply, or doesn't change, first proves with assert_native_rule_matches() that a rule
// for ::picker(select native) reaches the element, so it fails without the feature.
'use strict';

const NATIVE = '::picker(select native)';
const BASE = '::picker(select)';

// The computed style of the element's ::picker(select native), or of its ::picker(select) with native = false.
const picker_style = (el, native = true) => getComputedStyle(el, native ? NATIVE : BASE);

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
  const attrs = ['multiple', 'size'].filter((a) => el.hasAttribute(a))
    .map((a) => (el.getAttribute(a) ? ` ${a}="${el.getAttribute(a)}"` : ` ${a}`)).join('');
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}${attrs}>`;
}

// Positive precondition: the selector parses, and a rule for ::picker(select native) that sets `property` to `value`
// reaches el, so getComputedStyle() reports it.
function assert_native_rule_matches(el, property, value, what = describe(el)) {
  assert_true(CSS.supports(`selector(${NATIVE})`),
    `precondition: ${NATIVE} should parse (#native-argument)`);
  assert_equals(picker_style(el).getPropertyValue(property), value,
    `precondition: the ${NATIVE} rule that sets ${property}: ${value} should reach ${what} (#native-argument)`);
}

// Opens a select's picker with a real click, and resolves once it is open. Escape closes it at cleanup.
async function open_picker(t, select) {
  t.add_cleanup(() => close_picker(select));
  await test_driver.click(select);
  await new Promise(requestAnimationFrame);
  assert_true(select.matches(':open'),
    `precondition: a click on ${describe(select)} should open its picker, which :open then matches`);
}

async function close_picker(select) {
  if (!select.matches(':open')) return;
  await test_driver.send_keys(select, '\uE00C'); // Escape
  await new Promise(requestAnimationFrame);
}

// Turns each .step[data-step] of a manual test into a subtest with Pass and Fail buttons; the first press is the
// answer, and disables both. Before the buttons work, the step's check (a function in checks, by data-step) runs; if
// it throws, as it does in a browser without the feature, where a list of the usual width would look right, the step
// fails at once and its buttons are disabled.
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
      // One answer per step: after it, both buttons are disabled and the step says which was chosen.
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
