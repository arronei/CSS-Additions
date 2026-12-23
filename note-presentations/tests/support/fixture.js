'use strict';

// Inserts markup for one test, waits for it to render, and removes it afterward. Notes outside a section collect at
// the end of <body>, so the returned function searches the whole document.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await rendered();
  return (selector) => document.querySelector(selector);
}
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const box = (element) => element.getBoundingClientRect();
const isDrawn = (element) => element.getClientRects().length > 0;
const inViewport = (element) => box(element).bottom > 0 && box(element).top < innerHeight;
// Layout rounds to fractions of a pixel, so geometry is compared to within one and a half pixels.
const assert_near = (actual, expected, description) => assert_approx_equals(actual, expected, 1.5, description);
