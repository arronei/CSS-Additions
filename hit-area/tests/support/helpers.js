// Helpers for the CSS Hit Area tests.

// Waits until layout has settled: sizes and positions that depend on a query's answer or on another box are final after a frame.
async function settled() {
  for (let i = 0; i < 4; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
}

// Puts HTML in the page's #stage, a box at the top left of the viewport that every point the tests use is in, unless they say otherwise.
// A page that uses Ahem gets it loaded first, because its font would otherwise load only once text uses it.
// It is emptied when the test ends.
async function place(t, html) {
  await document.fonts.load('20px Ahem'); // Resolves at once in a page without the font.
  const stage = document.getElementById('stage');
  stage.innerHTML = html;
  t.add_cleanup(() => { stage.innerHTML = ''; });
  await settled();
}

// Asserts which element is hit at a point, by its id ("html" for the root element, null for none).
function assert_hit(x, y, id, why) {
  const el = document.elementFromPoint(x, y);
  assert_equals(el && (el.id || el.localName), id, `at ${x}, ${y}: ${why}`);
}

// Asserts how far an element's extended area reaches beyond a rectangle, on each side, in CSS pixels of the viewport. Checks 2px inside and
// 2px outside each edge, at the middle of the side. `rect` is the element's border box unless one is given.
function assert_reach(el, [top, right, bottom, left], why, rect = el.getBoundingClientRect()) {
  const x = (rect.left + rect.right) / 2;
  const y = (rect.top + rect.bottom) / 2;
  const sides = { top: [x, rect.top, 0, -1, top], right: [rect.right, y, 1, 0, right], bottom: [x, rect.bottom, 0, 1, bottom], left: [rect.left, y, -1, 0, left] };
  for (const [side, [startX, startY, dx, dy, reach]] of Object.entries(sides)) {
    const at = (distance) => document.elementFromPoint(startX + dx * distance, startY + dy * distance);
    if (reach > 0) assert_equals(at(reach - 2)?.id, el.id, `${reach - 2}px beyond the ${side} edge is in the area: ${why}`);
    assert_not_equals(at(reach + 2)?.id, el.id, `${reach + 2}px beyond the ${side} edge is outside the area: ${why}`);
  }
}

// Real input, through testdriver.js.
const pointer = () => new test_driver.Actions();
const moveTo = async (x, y) => { await pointer().pointerMove(x, y).send(); await settled(); };
// Presses at the first point, drags through the others, and releases at the last one.
async function drag(start, ...points) {
  if (window.eventSender) {
    // In Chromium's own test runner, only its eventSender can carry out a drag and drop.
    eventSender.dragMode = false; // Otherwise it holds the moves back until the button is up.
    eventSender.mouseMoveTo(...start);
    eventSender.mouseDown();
    for (const point of points) {
      eventSender.mouseMoveTo(...point);
      await settled();
    }
    eventSender.mouseUp();
    eventSender.dragMode = true;
  } else {
    let actions = pointer().pointerMove(...start).pointerDown();
    for (const point of points) actions = actions.pointerMove(...point);
    await actions.pause(100).pointerUp().send();
  }
  await settled();
}
// Leaves the pointer where nothing listens, so its position doesn't affect the next subtest. Call it first in a subtest that uses the pointer.
async function park(t) {
  t.add_cleanup(() => pointer().pointerMove(780, 580).send());
  await moveTo(780, 580);
}
// Records the events that a node gets, as "type target".
function record(t, node, types) {
  const log = [];
  for (const type of types) {
    const listener = (event) => log.push(`${type} ${event.target.id || event.target.localName}`);
    node.addEventListener(type, listener);
    t.add_cleanup(() => node.removeEventListener(type, listener));
  }
  return log;
}

// For the manual test: turns each .step[data-step] into a subtest with Pass and Fail buttons; the first press is the
// answer, and disables both. Before the buttons work, the step's check (a function in checks, by data-step) runs; if
// it throws, as it does in a browser without the feature, the step fails at once and its buttons are disabled.
async function run_manual_steps(checks) {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    try {
      await checks[step.dataset.step]();
    } catch (error) {
      precondition = error;
    }
    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.textContent = 'Pass';
      fail.textContent = 'Fail';
      const note = (text, className) => step.append(Object.assign(document.createElement('p'), { textContent: text, className }));
      const answered = (result) => {
        pass.disabled = fail.disabled = true;
        step.dataset.result = result;
        note(`You answered: ${result === 'pass' ? 'Pass' : 'Fail'}.`, 'answer');
      };
      pass.onclick = () => { answered('pass'); resolve(); };
      fail.onclick = () => { answered('fail'); reject(new Error('the tester saw a different result than the step describes')); };
      step.append(pass, fail);
      if (precondition) {
        pass.disabled = fail.disabled = true;
        step.dataset.result = 'fail';
        note(`Failed before you could check it: ${precondition.message}`, 'precondition');
      }
    });
    answer.catch(() => {});
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
}
