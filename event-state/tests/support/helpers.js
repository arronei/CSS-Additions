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

// ------------------------------------------------------------------------------------------------------------------
// Added with REQUIREMENTS.md. The helpers above are unchanged.

const bubbling = (type, options = {}) => new Event(type, { bubbles: true, cancelable: true, ...options });

// Clicks an element whose style attribute has a valid event-fire declaration and then `declaration`. If the second one
// is invalid it is dropped, as any invalid declaration is, so the first one wins and the click adds data-fallback.
// That needs the feature, so "this is invalid" can't pass in a browser that knows neither declaration.
function falls_back(t, declaration, html = '<div id=target></div>') {
  const el = setup(t, html);
  el.setAttribute('style', `event-attribute: data-default; event-fire: set data-fallback click; ${declaration}`);
  el.dispatchEvent(bubbling('click'));
  return el.hasAttribute('data-fallback');
}

// The <event-key>s, with the KeyboardEvent key value and the WebDriver code of each (#event-fire).
const KEYS = {
  enter: ['Enter', '\uE007'], escape: ['Escape', '\uE00C'], tab: ['Tab', '\uE004'],
  arrowup: ['ArrowUp', '\uE013'], arrowdown: ['ArrowDown', '\uE015'],
  arrowleft: ['ArrowLeft', '\uE012'], arrowright: ['ArrowRight', '\uE014'],
  home: ['Home', '\uE011'], end: ['End', '\uE010'], pageup: ['PageUp', '\uE00E'], pagedown: ['PageDown', '\uE00F'],
};
