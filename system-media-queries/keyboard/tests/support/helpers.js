// Helpers for the keyboard and virtual-keyboard tests. Load after /resources/testharness.js and support/media-queries.js.
'use strict';

const KEYBOARD = ['(keyboard: none)', '(keyboard: physical)', '(keyboard)'];
const VIRTUAL_KEYBOARD = ['(virtual-keyboard: hidden)', '(virtual-keyboard: visible)', '(virtual-keyboard)'];

const next_frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

// Whether the page runs on a desktop or laptop computer without a touchscreen. A computer that folds or comes apart into a
// tablet has one, and so does a tablet or a phone that asks for desktop sites, which are the devices that this can't tell apart.
const is_plain_computer = () => navigator.maxTouchPoints === 0 && !navigator.userAgentData?.mobile
  && /Windows NT|Macintosh|X11/.test(navigator.userAgent) && !/\bMobile\b|\bTV\b|SmartTV|CrKey/i.test(navigator.userAgent);

// The platform default (#keyboard-feature): physical on desktop and laptop computers, and none on phones and
// tablets. Null where script can't tell what the device is: many tablets ask for desktop sites, as some laptops have a touchscreen.
function platform_default() {
  if (is_plain_computer()) return 'physical';
  return navigator.userAgentData?.mobile || /iPhone|iPad|Android.*\bMobile\b/.test(navigator.userAgent) ? 'none' : null;
}

// For subtests about what happens while no on-screen keyboard is showing. Only a touchscreen brings one up by itself.
function assert_no_on_screen_keyboard() {
  assert_implements_optional(is_plain_computer(), 'this device can show an on-screen keyboard, so the subtest needs another one');
}

// Checks that virtual-keyboard is hidden. `matches` says whether a condition matches, in this document or in another one.
function assert_hidden(matches, why) {
  assert_true(matches('(virtual-keyboard: hidden)'), `(virtual-keyboard: hidden) matches: ${why}`);
  assert_false(matches('(virtual-keyboard: visible)'), `(virtual-keyboard: visible) doesn't match: ${why}`);
  assert_false(matches('(virtual-keyboard)'), `(virtual-keyboard) is false: ${why}`);
}

// The value of keyboard, from a function that says whether a condition matches. It fails the calling subtest in a user agent
// without the feature.
function keyboard_value(matches) {
  const values = ['none', 'physical'].filter((value) => matches(`(keyboard: ${value})`));
  assert_equals(values.length, 1, 'keyboard has exactly one value (#keyboard-feature)');
  assert_equals(matches('(keyboard)'), values[0] === 'physical', '(keyboard) means physical (#keyboard-feature)');
  return values[0];
}

// Loads support/evaluate-frame.html in a frame, and resolves with { origin, matches, rules }: two functions that say whether
// a condition matches in it, by matchMedia() and by a style rule. `origin` is the frame's origin. With `outer`, the frame is
// inside a page of that origin, whose own allow attribute is `outerAllow`.
function evaluate_in_frame(t, { attributes = {}, origin = location.origin, outer = null, outerAllow = null } = {}) {
  const inner = new URL(new URL('../../../support/evaluate-frame.html', location.href).pathname, origin);
  for (const condition of [...KEYBOARD, ...VIRTUAL_KEYBOARD]) inner.searchParams.append('condition', condition);
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(outer ? { allow: outerAllow ?? '' } : attributes)) frame.setAttribute(name, value);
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
