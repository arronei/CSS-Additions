// Helpers for the accessibility preference tests. Load after /resources/testharness.js and support/media-queries.js.
'use strict';

const NONE = 'no-preference'; // The observable value of every feature (#features).
const FEATURES = [
  ['prefers-bold-text', 'bold'],
  ['prefers-button-shapes', 'show'],
  ['prefers-differentiate-without-color', 'differentiate'],
  ['prefers-on-off-labels', 'show'],
  ['prefers-reduced-caret-blink', 'reduce'],
].map(([name, on]) => ({ name, on, active: `(${name}: ${on})`, inactive: `(${name}: ${NONE})`, boolean: `(${name})` }));

const next_frame = (win = window) => new Promise((resolve) => win.requestAnimationFrame(resolve));

// The two kinds of same-origin document that use protected evaluation whatever the user has chosen (#which-evaluation), so
// a test can look into them. The page itself uses full evaluation if the user shares a setting.
const PROTECTED = [
  ['a frame that isn\'t allowed accessibility-preferences', { allow: "accessibility-preferences 'none'" }],
  ['a document without script', { sandbox: 'allow-same-origin' }],
];

// Adds a frame of one of those kinds, and proves that it knows the features and sees the observable value.
async function add_protected_frame(t, attributes, body, style = '') {
  const frame = await add_frame(t, { width: 600, height: 400, ...attributes },
    `<!doctype html><title>frame</title><style>body { margin: 8px; } ${style}</style>${body}<script>document.documentElement.className = 'script';<\/script>`);
  const win = frame.contentWindow;
  const scripting = win.document.documentElement.className === 'script';
  assert_equals(scripting, !attributes.sandbox, 'precondition: whether script runs in the frame');
  for (const { name, active, inactive } of FEATURES) {
    assert_true(win.matchMedia(inactive).matches, `precondition: ${name} is known, and is no-preference in protected evaluation (#features)`);
    assert_false(win.matchMedia(active).matches, `${active} doesn't match in protected evaluation (Privacy Protections, #two-styles)`);
  }
  return win;
}

// The values of the features, sorted as FEATURES is, from a function that says whether a condition matches. It fails the
// calling subtest in a user agent without the features.
function preferences(matches) {
  return FEATURES.map(({ name, on, active, inactive, boolean }) => {
    assert_not_equals(matches(active), matches(inactive), `${name} has exactly one value (#features)`);
    assert_equals(matches(boolean), matches(active), `(${name}) means ${on} (#features)`);
    return matches(active) ? on : NONE;
  });
}
const ALL_NONE = FEATURES.map(() => NONE);

// Loads support/evaluate-frame.html in a frame, and resolves with { origin, matches }: its origin, and a function that says
// whether a condition matches in it. With `outer`, the frame is inside a page of that origin, whose own allow attribute is
// `outerAllow`.
function evaluate_in_frame(t, { attributes = {}, origin = location.origin, outer = null, outerAllow = '' } = {}) {
  const inner = new URL(new URL('../../../support/evaluate-frame.html', location.href).pathname, origin);
  for (const { active, inactive, boolean } of FEATURES) {
    for (const condition of [active, inactive, boolean]) inner.searchParams.append('condition', condition);
  }
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(outer ? { allow: outerAllow } : attributes)) frame.setAttribute(name, value);
  let src = inner;
  if (outer) {
    src = new URL(new URL('support/embed.html', location.href).pathname, outer);
    src.searchParams.set('src', inner);
    for (const [name, value] of Object.entries(attributes)) src.searchParams.set(name, value);
  }
  frame.src = src;
  t.add_cleanup(() => frame.remove());
  return new Promise((resolve) => {
    const listener = ({ data, source, origin: from }) => {
      if (!frame.contentWindow || (source !== frame.contentWindow && source !== frame.contentWindow[0])) return;
      removeEventListener('message', listener);
      for (const [condition, { known, matches, rule }] of Object.entries(data.results)) {
        assert_true(known, `precondition: ${condition} is known in the frame`);
        assert_equals(rule, matches, `a style rule under ${condition} in the frame agrees with matchMedia()`);
      }
      resolve({ origin: from, matches: (condition) => data.results[condition].matches });
    };
    addEventListener('message', t.step_func(listener));
    document.body.append(frame);
  });
}
