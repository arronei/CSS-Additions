// Helpers shared by the event-state tests.
'use strict';

// Adds markup to the page for one test, and removes it afterwards. Returns the first element with an id of "target".
function setup(t, html) {
  const host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  t.add_cleanup(() => host.remove());
  return host.querySelector('#target');
}

const key = (value, options = {}) => new KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true, ...options });

// The changes are made before dispatchEvent() returns.
const assert_has = (el, name, message) => assert_true(el.hasAttribute(name), `${message}: should have ${name}`);
const assert_has_not = (el, name, message) => assert_false(el.hasAttribute(name), `${message}: shouldn't have ${name}`);
