// Helpers for the CSS Fit Priority tests.
//
// Each assertion message says what the spec expects and which section says so: "<what>: <expectation> (#<section>)",
// followed by the harness's "expected … but got …". Sections are anchors in
// https://arronei.github.io/CSS-Additions/fit-priority/spec/.

// Waits until layout has settled: sizes and positions that depend on a query's answer or on another box are final after a frame.
async function settled() {
  for (let i = 0; i < 4; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
}

// The rest is used by the files that came with REQUIREMENTS.md.
//
// The fixture is a flex container, .fp, that is 300px wide with `overflow-items: hide`. Its items are 100px wide and 20px tall and don't
// flex, unless a test says otherwise, so three fit. Items are named by their index in the container.
//
// .fp-query is also a fit-state container. Every `hidden-items = N` query, N from 0 to 9, sets --n on the .fp-answer element
// in it, which is absolutely positioned and so isn't an item. "none" means that no such query matches: the query is unknown there, or
// isn't supported. So 0 hidden items and an unknown query differ.
document.head.append(Object.assign(document.createElement('style'), {
  textContent: `
    .fp { display: flex; overflow-items: hide; width: 300px; }
    .fp > * { box-sizing: border-box; height: 20px; flex: none; }
    .fp-query { container-type: fit-state; }
    .fp-answer { position: absolute; --n: none; }
    ${Array.from({ length: 10 }, (_, n) => `@container fit-state(hidden-items = ${n}) { .fp-answer { --n: ${n}; } }`).join('\n')}`,
}));

// An item: <div> with a fit-priority, a width, and more styles and contents.
const item = (priority, width = 100, style = '', content = '') =>
  `<div style="fit-priority: ${priority}; width: ${width}px; ${style}">${content}</div>`;
// A container. Each item is HTML, or a fit-priority for a plain item.
const bar_html = (items, { style = '', className = '', item_style = '', tag = 'div', attributes = '' } = {}) =>
  `<${tag} class="fp ${className}" style="${style}" ${attributes}>${items.map((i) => (String(i).startsWith('<') ? i : item(i, 100, item_style))).join('')}` +
  `${/fp-query/.test(className) ? '<i class="fp-answer"></i>' : ''}</${tag}>`;

// Adds HTML at the top of the page for the length of a subtest, waits for layout, and returns its first element.
async function add_html(t, html) {
  const holder = document.createElement('div');
  holder.innerHTML = html;
  document.body.prepend(holder);
  t.add_cleanup(() => holder.remove());
  await settled();
  return holder.firstElementChild;
}
const add_bar = (t, items, options) => add_html(t, bar_html(items, options));

// Adds a style sheet for the length of a subtest.
function add_css(t, css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  t.add_cleanup(() => style.remove());
  return style;
}

// Adds declarations to an element's style attribute, and waits for layout.
async function restyle(el, css) {
  el.setAttribute('style', `${el.getAttribute('style') ?? ''}; ${css}`);
  await settled();
}

// The items that have fragments, by index (#hidden-items: a fit-hidden item has none).
const shown_items = (bar) => [...bar.children].filter((el) => !el.matches('.fp-answer'))
  .flatMap((el, i) => (el.getClientRects().length ? [i] : []));
const assert_shown = (bar, expected, message) => assert_array_equals(shown_items(bar), expected, `${message}: the items that are shown`);

// Positive precondition for a subtest that asserts that nothing is hidden: a container in the same document, four 100px items in
// 300px, hides the last. It fails without the feature.
async function assert_hides_now(t) {
  const bar = await add_bar(t, [0, 0, 0, 0]);
  assert_shown(bar, [0, 1, 2], 'precondition: four 100px items in 300px, the last is hidden (#algorithm)');
}

// Checks a list of containers in one subtest: [what, items, options, the items shown, why].
async function assert_bars(t, cases) {
  for (const [what, items, options, expected, why] of cases) assert_shown(await add_bar(t, items, options), expected, `${what}: ${why}`);
}
const bars_test = (name, cases) => promise_test((t) => assert_bars(t, cases), name);

// Where a box is on the main axis of a row container: [distance from its left content edge, width].
function place(el, bar = el.closest('.fp')) {
  const [a, b] = [bar.getBoundingClientRect(), el.getBoundingClientRect()];
  const style = getComputedStyle(bar);
  return [b.left - a.left - parseFloat(style.borderLeftWidth) - parseFloat(style.paddingLeft), b.width];
}
function assert_places(bar, expected, message) {
  for (const [i, [left, width]] of Object.entries(expected)) {
    const actual = place(bar.children[i], bar);
    assert_approx_equals(actual[0], left, 0.5, `${message}: the left edge of item ${i}`);
    assert_approx_equals(actual[1], width, 0.5, `${message}: the width of item ${i}`);
  }
}

// The number of hidden items in a .fp-query container, as its queries see it: a number, or "none".
function answer_of(bar) {
  const n = getComputedStyle(bar.querySelector(':scope > .fp-answer')).getPropertyValue('--n').trim();
  return n === 'none' || n === '' ? 'none' : Number(n);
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
