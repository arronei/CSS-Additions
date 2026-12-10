'use strict';

// Inserts markup for one test, waits a frame, and removes it afterward. Returns a lookup by id. A browser that
// supports scroll-sync needs no wait; a polyfill reads the new styles at the next frame.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = `<style>.pane { overflow: hidden; width: 100px; height: 100px; }</style>${html}`;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await frame();
  return (id) => container.querySelector(`#${id}`);
}

// A 100 by 100 pane with overflow: hidden, so there are no scrollbars to change its size. Its content is 500 by 500
// unless `size` says otherwise, so it can scroll 400px each way.
const pane = (id, style = '', size = 'width: 500px; height: 500px') =>
  `<div id="${id}" class="pane" style="${style}"><div style="${size}"></div></div>`;

// The spec moves the group while the source is scrolled. A polyfill can only move it when the scroll event fires, at
// the next frame, so tests check after a frame, except the one that checks the timing itself.
const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const offsets = (...panes) => panes.map((p) => [p.scrollTop, p.scrollLeft]);
