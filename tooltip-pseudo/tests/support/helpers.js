// Shared by the ::tooltip tests. Each assertion message says what the spec expects and which section says so:
// "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/.
//
// A tooltip is shown by the user agent, and nothing about a displayed tooltip is visible to script (#computed,
// #privacy), so the automated tests read the style that getComputedStyle(element, '::tooltip') returns, which is the
// style the tooltip would have if it were displayed (#computed), and what the page can see around it: layout, the
// accessibility tree, and the requests the page makes.
//
// In a browser without the feature, ::tooltip is an invalid selector, so every rule for it is dropped, and
// getComputedStyle(element, '::tooltip') returns an empty declaration. A subtest that asserts that something doesn't
// apply, isn't exposed, or doesn't change first proves, in the same subtest, that a ::tooltip rule reaches the
// element's tooltip (assert_tooltip_rule_applies()), so it fails without the feature.
'use strict';

// Each fixture gets ids of its own: every subtest of a file shares one document.
let fixture_count = 0;

// Adds the HTML to the page for the length of one subtest. Every id="x" in it becomes a unique id, and the returned
// function looks an element up by the id as written. {id} in the HTML, also inside a <style>, is replaced by the
// unique prefix, so a rule can name a fixture's own elements: #{id}x is the element written id="x".
function fixture(t, html, parent = document.body) {
  const prefix = `f${++fixture_count}-`;
  const container = document.createElement('div');
  container.innerHTML = html.replaceAll('{id}', prefix).replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`);
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${CSS.escape(prefix + id)}`);
  $.prefix = prefix;
  $.container = container;
  return $;
}

// A <style> element in the head for the length of one subtest. {id} is replaced as in fixture(), given its $.
function style_rules(t, text, $) {
  const style = document.createElement('style');
  style.textContent = $ ? text.replaceAll('{id}', $.prefix) : text;
  document.head.append(style);
  t.add_cleanup(() => { style.remove(); });
  return style;
}

const tooltip_style = (el) => getComputedStyle(el, '::tooltip');
const tooltip_value = (el, property) => tooltip_style(el).getPropertyValue(property).trim();

// Positive precondition: ::tooltip parses, and a rule for it reaches the element's tooltip: the property, a tooltip
// property, has the value the rule gives it in getComputedStyle(el, '::tooltip').
function assert_tooltip_rule_applies(el, property, value, why = '') {
  assert_true(CSS.supports('selector(::tooltip)'), 'precondition: ::tooltip should parse as a selector (#pseudo)');
  assert_equals(tooltip_value(el, property), value,
    `precondition: ${property}, a tooltip property, should apply from the ::tooltip rule ${why}(#cascade, #core-set)`);
}

// Two frames, so style and layout have caught up.
async function frames(count = 2) {
  for (let i = 0; i < count; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// The color that a <color> value resolves to in an element with this color-scheme, as getComputedStyle gives it.
function resolve_color(value, scheme) {
  const probe = document.createElement('div');
  probe.style.colorScheme = scheme;
  probe.style.color = value;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  const attrs = ['class', 'title'].filter((a) => el.hasAttribute(a))
    .map((a) => ` ${a}="${el.getAttribute(a)}"`).join('');
  return `<${el.localName}${el.id ? ` id="${el.id.replace(/^f\d+-/, '')}"` : ''}${attrs}>`;
}

// For the manual test: turns each .step[data-step] into a subtest with Pass and Fail buttons; the first press is the
// answer, and disables both. Before the buttons work, the step's check (a function in checks, by data-step) runs; if
// it throws, as it does in a browser without the feature, where the browser's own native tooltip could look right, the
// step fails at once and its buttons are disabled. A check that returns { notApplicable: 'why' } (after proving that
// the feature is there) passes the step at once, with its buttons disabled: the spec lets this browser leave out what
// the step looks at.
function run_manual_steps(checks) {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    let not_applicable = null;
    try {
      not_applicable = checks[step.dataset.step]()?.notApplicable ?? null;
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
      pass.onclick = () => { answered('pass'); resolve(); };
      fail.onclick = () => { answered('fail'); reject(new Error('the tester saw a different result than the step describes')); };
      const buttons = document.createElement('p');
      buttons.className = 'buttons';
      buttons.append(pass, fail);
      step.append(buttons);
      if (precondition) {
        pass.disabled = fail.disabled = true;
        step.dataset.result = 'fail';
        const note = document.createElement('p');
        note.className = 'precondition';
        note.textContent = `Failed before you could check it: ${precondition.message}`;
        step.append(note);
      } else if (not_applicable) {
        pass.disabled = fail.disabled = true;
        step.dataset.result = 'pass';
        const note = document.createElement('p');
        note.className = 'answer';
        note.textContent = `Not applicable, so passed without you: ${not_applicable}`;
        step.append(note);
        resolve();
      }
    });
    answer.catch(() => {});
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
}
