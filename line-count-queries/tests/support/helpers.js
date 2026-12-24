// Helpers for the CSS Line Count Queries tests.
//
// Each assertion message says what the spec expects and which section says so: "<what>: <expectation> (#<section>)",
// followed by the harness's "expected … but got …". Sections are anchors in
// https://arronei.github.io/CSS-Additions/line-count-queries/spec/.
//
// Tests that depend on where text wraps draw it in Ahem (/fonts/ahem.css), where every glyph, and the space, is a square
// as wide as the font size: in the 200px wide `.lc` container, whose font is 20px Ahem, a line holds ten characters.

// Waits until layout has settled: sizes and positions that depend on a query's answer or on another box are final after a frame.
async function settled() {
  for (let i = 0; i < 4; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
}

// How a container's line count is read. Every `lines = N` query, N from 0 to 24, sets --n on the `.lc-answer` element that
// a container holds. "none" means that no such query matches: the query is unknown there, or isn't supported, or the count
// is above 24. So 0 lines and an unknown query differ. Setting a custom property that nothing uses doesn't change the layout.
{
  const style = document.createElement('style');
  style.textContent = `
    .lc { container-type: line-count; width: 200px; font: 20px/20px Ahem; }
    .lc p, .lc ul, .lc li { margin: 0; padding: 0; }
    .lc-answer { position: absolute; --n: none; }
    ${Array.from({ length: 25 }, (_, n) => `@container line-count(lines = ${n}) { .lc-answer { --n: ${n}; } }`).join('\n')}`;
  document.head.append(style);
}
const ANSWER = '<i class="lc-answer"></i>';

// Loads Ahem, for a promise_setup().
const load_ahem = () => document.fonts.load('20px Ahem');

// Adds HTML to the page for the length of a subtest, and returns its first element. An element whose class is lc gets
// an answer element at its end.
function add_html(t, html) {
  const holder = document.createElement('div');
  holder.innerHTML = html;
  for (const el of holder.querySelectorAll('.lc')) el.insertAdjacentHTML('beforeend', ANSWER);
  document.body.append(holder);
  t.add_cleanup(() => holder.remove());
  return holder.firstElementChild;
}

// Adds a style sheet for the length of a subtest.
function add_css(t, css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  t.add_cleanup(() => style.remove());
  return style;
}

// The line count of a container, as its queries see it: a number, or "none".
function answer_of(container) {
  const n = getComputedStyle(container.querySelector(':scope > .lc-answer')).getPropertyValue('--n').trim();
  return n === 'none' || n === '' ? 'none' : Number(n);
}

// Positive precondition for a subtest that asserts that something doesn't match, isn't counted, or has no effect:
// a container with two lines, in the same document, answers `lines = 2`. It fails without the feature.
async function assert_feature_active(t) {
  const probe = add_html(t, '<div class="lc">aa<br>bb</div>');
  await settled();
  assert_equals(answer_of(probe), 2, 'precondition: line-count(lines = 2) matches in a block container with two lines (#query)');
}

// Which of the @container conditions match for an element in the container: an object from each condition to true or false.
async function matching(t, container, queries) {
  const id = `q${matching.count = (matching.count ?? 0) + 1}`;
  add_css(t, queries.map((query, i) => `@container ${query} { .${id}-${i} { --match: yes; } }`).join('\n'));
  const probes = queries.map((_, i) => {
    const probe = document.createElement('i');
    probe.className = `${id}-${i}`;
    probe.style.position = 'absolute';
    container.append(probe);
    return probe;
  });
  await settled();
  const result = Object.fromEntries(queries.map((query, i) =>
    [query, getComputedStyle(probes[i]).getPropertyValue('--match').trim() === 'yes']));
  for (const probe of probes) probe.remove();
  return result;
}

// A subtest that adds a container, waits for layout, and checks its line count.
const lines_test = (html, expected, name, { style = '', why = '#counting' } = {}) => promise_test(async (t) => {
  const container = add_html(t, `<div class="lc" style="${style}">${html}</div>`);
  await settled();
  assert_equals(answer_of(container), expected, `${name}: the line count is ${expected} (${why})`);
}, name);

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
