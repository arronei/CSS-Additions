// Polyfill for `position-anchor: pointer`, from the CSS Anchoring to the Pointer proposal:
// https://arronei.github.io/CSS-Additions/pointer-anchor/spec/
//
// Browsers drop the unknown value, so write a custom property next to it:
//   #menu { position-anchor: pointer; --position-anchor: pointer; }
// The polyfill gives each such box a hidden anchor element with no size, at the point where the pointer
// was when the box was shown, and points the box's `position-anchor` at it. It needs native anchor
// positioning, and does nothing where `position-anchor: pointer` is supported.
(() => {
  if (CSS.supports('position-anchor', 'pointer') || !CSS.supports('anchor-name', '--a')) return;
  try {
    // Not inherited, so a box's descendants don't pick it up.
    CSS.registerProperty({ name: '--position-anchor', syntax: '*', inherits: false });
  } catch {}

  let point = null;        // the last pointer position, in viewport coordinates
  let viaPointer = false;  // whether the most recent interaction was with a pointer
  let count = 0;
  const anchors = new WeakMap(); // box -> its anchor element
  const watched = new WeakSet(); // boxes that ResizeObserver tells us about
  const shown = new WeakSet();   // ...and which of those are rendered

  const on = (types, fn) => types.forEach(type =>
    addEventListener(type, e => e.isTrusted && fn(e), { capture: true, passive: true }));

  on(['pointerdown', 'pointermove', 'pointerup'], e => {
    if (!e.isPrimary) return;
    point = [e.clientX, e.clientY];
    viaPointer = true;
  });
  // A mouse or pen that leaves the window, or moves into a frame, leaves no point. A lifted finger does.
  on(['pointerout'], e => { if (!e.relatedTarget && e.pointerType !== 'touch') point = null; });
  on(['keydown'], () => { viaPointer = false; });
  // A click or context menu caused by the keyboard or by assistive technology has an empty pointerType.
  on(['click', 'auxclick', 'contextmenu'], e => { if (e.pointerType === '') viaPointer = false; });

  const wantsPointer = el =>
    getComputedStyle(el).getPropertyValue('--position-anchor').trim() === 'pointer';

  function record(el) {
    if (!point || !viaPointer) {
      // Not opened with the pointer: behave as `auto`, which uses the implicit anchor element.
      release(el);
      el.style.setProperty('position-anchor', 'auto', 'important');
      return;
    }
    let anchor = anchors.get(el);
    if (!anchor) {
      anchor = document.createElement('pointer-anchor');
      anchor.style.cssText =
        `width:0;height:0;margin:0;padding:0;border:0;anchor-name:--pointer-anchor-${++count}`;
      anchors.set(el, anchor);
    }
    // The anchor goes first in the box's containing block, so the box can use it as an anchor.
    // TODO: arronei: offsetParent misses a fixed box whose containing block is a transformed ancestor,
    // and the offset below ignores a scaled or rotated containing block. Walk the ancestors if that matters.
    const fixed = getComputedStyle(el).position === 'fixed';
    anchor.style.position = fixed ? 'fixed' : 'absolute';
    (fixed ? document.body : el.offsetParent ?? document.body).prepend(anchor);
    anchor.style.left = anchor.style.top = '0px';
    const origin = anchor.getBoundingClientRect();
    anchor.style.left = `${point[0] - origin.left}px`;
    anchor.style.top = `${point[1] - origin.top}px`;
    el.style.setProperty('position-anchor', anchor.style.getPropertyValue('anchor-name'), 'important');
  }

  function release(el) {
    anchors.get(el)?.remove();
    anchors.delete(el);
    el.style.removeProperty('position-anchor');
  }

  // Popovers and dialogs record the point when they are shown, as the spec asks HTML to do. That covers a
  // popover shown again while its exit transition is still running. The anchor is kept after it closes,
  // so the box doesn't jump while it fades out.
  on(['beforetoggle'], e => {
    if (e.newState === 'open' && wantsPointer(e.target)) record(e.target);
  });

  // Other boxes record the point when they start being rendered. ResizeObserver runs after layout and
  // before paint, so the box is never painted in the wrong place. Moving the box can change its size,
  // which makes the browser log a harmless "ResizeObserver loop" error.
  const ro = new ResizeObserver(entries => {
    for (const { target: el } of entries) {
      const rendered = el.getClientRects().length > 0;
      if (rendered && !shown.has(el)) record(el);
      if (!rendered && shown.has(el)) release(el);
      if (rendered) shown.add(el);
      else shown.delete(el);
    }
  });

  // TODO: arronei: doesn't look inside shadow roots.
  function scan(root) {
    for (const el of [root, ...root.querySelectorAll('*')]) {
      if (el.matches('[popover], dialog, pointer-anchor')) continue;
      if (wantsPointer(el)) {
        if (!watched.has(el)) ro.observe(el);
        watched.add(el);
      } else if (watched.has(el)) {
        ro.unobserve(el);
        watched.delete(el);
        shown.delete(el);
        release(el);
      }
    }
  }

  // Inline style changes aren't watched: they would make the polyfill react to its own changes, and to
  // every frame of a script animation. Set --position-anchor in a style sheet.
  const mo = new MutationObserver(records => {
    for (const r of records) {
      for (const node of r.removedNodes) {
        if (node.nodeType !== 1) continue;
        for (const el of [node, ...node.querySelectorAll('*')]) if (anchors.has(el)) release(el);
      }
      for (const node of r.type === 'childList' ? r.addedNodes : [r.target]) {
        if (node.nodeType === 1) scan(node);
      }
    }
  });

  const start = () => {
    scan(document.documentElement);
    mo.observe(document.documentElement, {
      subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'popover'],
    });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();
})();
