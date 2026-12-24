// Helpers for the window-focus tests. Load after /resources/testharness.js and support/media-queries.js.
'use strict';

const ACTIVE = '(window-focus: active)';
const INACTIVE = '(window-focus: inactive)';

// What a document's queries and its document.hasFocus() say at one moment. Only strings and booleans, so that a frame
// can post it.
function read_state(win = window) {
  const matches = (query) => win.matchMedia(query).matches;
  return {
    values: [ACTIVE, INACTIVE].filter(matches).map((query) => query.slice(15, -1)),
    boolean: matches('(window-focus)'),
    negated: matches('not (window-focus)'),
    rules: [ACTIVE, INACTIVE, '(window-focus)', 'not (window-focus)'].filter((query) => rule_matches(query, win.document)),
    hasFocus: win.document.hasFocus(),
    origin: win.origin,
  };
}

// Checks everything that a document says against the value it must have. It fails where the feature isn't known, so a
// subtest that calls it can't pass there.
function assert_state(state, expected, where) {
  assert_array_equals(state.values, [expected], `${where}: exactly one value matches, ${expected}`);
  assert_equals(state.boolean, expected === 'active', `${where}: (window-focus) means active (#feature)`);
  assert_equals(state.negated, expected !== 'active', `${where}: not (window-focus) means inactive (#feature)`);
  assert_array_equals(state.rules, expected === 'active' ? [ACTIVE, '(window-focus)'] : [INACTIVE, 'not (window-focus)'],
    `${where}: style rules agree with matchMedia()`);
}

// Something in this document to move the focus to, away from the frames.
function focus_here(t) {
  const button = document.createElement('button');
  document.body.append(button);
  t.add_cleanup(() => button.remove());
  button.focus();
  assert_equals(document.activeElement, button, 'precondition: the focus is in this document');
  return button;
}

// Many subtests move the focus between documents, which means something only in a window that has system focus. In a
// window that doesn't, the result is PRECONDITION_FAILED: it says nothing about the user agent. The focus starts in this
// document, wherever an earlier subtest left it.
function require_system_focus(t) {
  assert_true(query_is_known(ACTIVE), `precondition: ${ACTIVE} is known`);
  focus_here(t);
  assert_implements_optional(document.hasFocus(), 'precondition: the window running this test has system focus');
}

// support/report.html posts "ready" to the top-level window when it has loaded, and answers any message to it with its
// read_state(). `path` is the page to load; with `nest`, a page of the frame's origin embeds one at the origin
// `nest`, with the allow attribute `nestAllow`, and the inner one reports.
const report_url = (origin, path = 'report.html') => `${origin}${new URL(`support/${path}`, location.href).pathname}`;

function ready_from(t, find) {
  return new Promise((resolve) => {
    const listener = ({ data, source }) => {
      if (data !== 'ready' || source !== find()) return;
      removeEventListener('message', listener);
      resolve(source);
    };
    addEventListener('message', listener);
    t.add_cleanup(() => removeEventListener('message', listener));
  });
}

async function report_frame(t, { attributes = {}, origin = location.origin, path, nest, nestAllow } = {}) {
  const element = document.createElement('iframe');
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  const url = new URL(report_url(origin, path));
  if (nest) {
    url.searchParams.set('nest', report_url(nest));
    if (nestAllow) url.searchParams.set('allow', nestAllow);
  }
  element.src = url;
  const ready = ready_from(t, () => (nest ? element.contentWindow?.[0] : element.contentWindow));
  document.body.append(element);
  t.add_cleanup(() => element.remove());
  const win = await ready;
  return { element, win, read: () => read_from(win) };
}

function read_from(win) {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = ({ data }) => resolve(data);
    win.postMessage('read', '*', [port2]);
  });
}

// Reads a frame until it has, or doesn't have, the focus: in another process, that takes a moment.
async function read_when(read, hasFocus) {
  for (let i = 0; i < 200; i++) {
    const state = await read();
    if (state.hasFocus === hasFocus) return state;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert_unreached(`precondition: document.hasFocus() becomes ${hasFocus} in the frame`);
}

// Two rendering updates, after which every change event that was due has fired.
const rendered = (win = window) =>
  new Promise((resolve) => win.requestAnimationFrame(() => win.requestAnimationFrame(() => setTimeout(resolve))));

// Puts a style sheet in a document that stays there, and returns a function that reads the value its rules have.
// rule_matches() adds a new style sheet each time, so it can't tell that a user agent forgot to evaluate old ones again.
function watch_rules(doc) {
  const style = doc.createElement('style');
  style.textContent = ['active', 'inactive'].map((value) => `@media (window-focus: ${value}) { :root { --value: ${value}; } }`).join('\n');
  doc.head.append(style);
  return () => doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue('--value').trim();
}

// Whether each media query matches in an SVG image, which has a document but no script. A rule under the query paints one
// pixel green there, and a canvas reads it.
async function matches_in_svg_image(queries) {
  const css = queries.map((query, i) => `@media ${query} { #pixel${i} { fill: lime; } }`).join('\n');
  const pixels = queries.map((query, i) => `<rect id="pixel${i}" x="${i}" width="1" height="1"/>`).join('');
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${queries.length}" height="1"><style>rect { fill: red; } ${css}</style>${pixels}</svg>`)}`;
  await image.decode();
  const context = Object.assign(document.createElement('canvas'), { width: queries.length, height: 1 }).getContext('2d');
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, queries.length, 1);
  return queries.map((query, i) => data[i * 4 + 1] > 128);
}
