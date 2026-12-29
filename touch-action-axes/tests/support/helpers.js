'use strict';

// Adds markup to the page, removes it when the test is over, and returns the element that holds it.
function fixture(t, html) {
  const box = document.createElement('div');
  box.innerHTML = html;
  document.body.append(box);
  t.add_cleanup(() => box.remove());
  return box;
}

// Sets touch-action with a style attribute, and keeps the rest of the attribute. A browser without the feature drops the value.
function set(el, value) {
  const { writingMode, direction, width, height } = el.style;
  const rest = Object.entries({ 'writing-mode': writingMode, direction, width, height }).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  el.setAttribute('style', [...rest, `touch-action: ${value}`].join('; '));
}

const touchAction = (el) => getComputedStyle(el).touchAction;

const frames = async (count = 2) => { while (count--) await new Promise((resolve) => requestAnimationFrame(resolve)); };
