// Shared by the tooltip-template tests. Each assertion message says what the spec expects and which section says so:
// "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/tooltip-template/spec/. "CSS-TOOLTIP #x" is an
// anchor in https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/.
//
// A tooltip is shown by the user agent, and nothing about a displayed tooltip, or its tooltip tree, is visible to
// script (#encapsulation; CSS-TOOLTIP #computed). So the automated tests read what script can see:
//
// - getComputedStyle(element, '::tooltip'), which is the style the tooltip would have if it were displayed
//   (CSS-TOOLTIP #computed). Its white-space tells whether the tooltip would have a tooltip tree: the user agent style
//   sheet gives the tooltip box white-space: normal when it has one, and pre-line when it doesn't (#slotting). So every
//   step of #resolving, and every rule that decides whether a template shows the text (#slot-required), is read
//   through it. A :host rule in a template styles the box, so its declarations show in it too (#encapsulation).
// - The requests the page makes (Resource Timing): a template's resources are fetched when an element that uses it is
//   rendered (#resources), and nothing else in it is fetched (#encapsulation, #allowed).
// - The accessibility tree, through testdriver.js (#inert-rules).
//
// No test sends pointer input, so no tooltip is displayed while they run.
//
// In a browser without the feature, tooltip-template is an unknown property and ::tooltip an invalid selector, so every
// declaration of it is dropped, and getComputedStyle(element, '::tooltip') returns an empty declaration. A subtest that
// asserts that a template isn't used, that something isn't fetched, or that something doesn't change first proves, in
// the same subtest, that the feature is there: that a template is used (assert_template_used()), or that the fetch the
// spec asks for does happen.
'use strict';

const SPEC = 'https://arronei.github.io/CSS-Additions/tooltip-template/spec/';

// Each fixture gets ids of its own: every subtest of a file shares one document.
let fixture_count = 0;

// Adds the HTML to the page for the length of one subtest. Every id="x" in it becomes a unique id, and the returned
// function looks an element up by the id as written. {id} in the HTML, also inside a <style> or a <template>, is
// replaced by the unique prefix, so a rule can name a fixture's own elements and templates: #{id}x is the element
// written id="x".
function fixture(t, html, parent = document.body) {
  const prefix = `f${++fixture_count}-`;
  const container = document.createElement('div');
  container.innerHTML = unique_ids(html, prefix);
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${CSS.escape(prefix + id)}`);
  $.prefix = prefix;
  $.container = container;
  return $;
}

function unique_ids(html, prefix) {
  return html.replaceAll('{id}', prefix).replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`);
}

// A shadow root on the element, with the HTML in it; ids and {id} are made unique with the fixture's prefix, as in
// fixture(). Returns the root, and $ looks up an element in it.
function shadow_fixture(host, html, $) {
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = unique_ids(html, $.prefix);
  root.$ = (id) => root.getElementById($.prefix + id);
  return root;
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

// The white-space of the tooltip box, which tells whether the tooltip would have a tooltip tree: normal with one,
// pre-line without (#slotting, #resolving).
const box_white_space = (el) => tooltip_style(el).whiteSpace;

function assert_feature() {
  assert_true(CSS.supports('tooltip-template', 'none'), 'precondition: tooltip-template should be a supported property (#property)');
  assert_true(CSS.supports('selector(::tooltip)'), 'precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo)');
}

// The tooltip of el would have a tooltip tree: its box has white-space: normal (#slotting).
function assert_template_used(el, why) {
  assert_feature();
  assert_equals(box_white_space(el), 'normal',
    `${why}: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting)`);
}

// The tooltip of el would have no tooltip tree, and is displayed as with tooltip-template: none: its box has the
// pre-line of CSS-TOOLTIP. Callers prove first, in the same subtest, that a template can be used (assert_template_used()
// on a control), so this fails without the feature.
function assert_template_not_used(el, why) {
  assert_feature();
  assert_equals(box_white_space(el), 'pre-line',
    `${why}: there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting)`);
}

// Two frames, so style and layout have caught up.
async function frames(count = 2) {
  for (let i = 0; i < count; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// Resource Timing: a URL the page hasn't used before, whether it has been fetched, and a wait for its fetch.
let url_count = 0;
const unique_url = (path) => new URL(`${path}${path.includes('?') ? '&' : '?'}tooltip-template-${Date.now()}-${++url_count}`, location.href).href;
// A Resource Timing entry's name keeps the fragment of the URL that was requested (<use href="tip.svg#r"> is listed as
// "…/tip.svg#r"), so both sides are compared without it: otherwise a fetch through a URL with a fragment is never seen.
const without_fragment = (url) => url.split('#')[0];
const fetched = (url) => performance.getEntriesByType('resource').some((entry) => without_fragment(entry.name) === without_fragment(url));
// Waits up to ms for a fetch of the URL to start. Returns whether it did.
async function wait_for_fetch(url, ms = 2000) {
  const until = performance.now() + ms;
  while (!fetched(url) && performance.now() < until) await new Promise((resolve) => setTimeout(resolve, 50));
  return fetched(url);
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
// step fails at once and its buttons are disabled.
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
      }
    });
    answer.catch(() => {});
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
}
