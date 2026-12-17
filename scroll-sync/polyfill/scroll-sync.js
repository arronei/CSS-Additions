// Polyfill for CSS Scroll Synchronization: https://arronei.github.io/CSS-Additions/scroll-sync/spec/
//
// Browsers drop the scroll-sync properties, so this script rewrites them in the page's style sheets and style
// attributes to registered custom properties: `scroll-sync-name` becomes `--scroll-sync-name`, and so on, and the
// `scroll-sync` shorthand is expanded to the three longhands. It reads their computed values to find each element's
// sync entries, and copies scroll positions by the spec's algorithm when a scroll event fires.
(() => {
  'use strict';

  if (CSS.supports('scroll-sync-name', '--a')) return; // Supported natively.

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting the properties

  const INITIAL = { name: 'none', axis: 'both', mode: 'offset', scope: 'none' };
  for (const [part, initialValue] of Object.entries(INITIAL)) {
    try { CSS.registerProperty({ name: `--scroll-sync-${part}`, syntax: '*', inherits: false, initialValue }); } catch { /* already registered */ }
  }

  const NAME = '--[\\w-]+';
  const AXIS = 'block|inline|x|y|both';
  const MODE = 'offset|proportional';
  const listOf = (item) => new RegExp(`^(?:${item})(?:\\s*,\\s*(?:${item}))*$`, 'i');
  const VALID = {
    name: new RegExp(`^none$|${listOf(NAME).source}`, 'i'),
    axis: listOf(AXIS),
    mode: listOf(MODE),
    scope: new RegExp(`^(?:none|all)$|${listOf(NAME).source}`, 'i'),
  };
  const ITEM = new RegExp(`^(${NAME})(?:\\s+(${AXIS}))?(?:\\s+(${MODE}))?$`, 'i');

  // A declaration of one of the properties, not preceded by a dash, so `--scroll-sync-name` isn't matched again.
  const USES = /(?<![-\w])scroll-sync(?:-(name|axis|mode|scope))?\s*:/i;
  const DECLARATION = /(?<![-\w])scroll-sync(?:-(name|axis|mode|scope))?\s*:\s*([^;}!]*?)\s*(!\s*important)?\s*(?=[;}]|$)/gi;

  // Invalid declarations become nothing, so an earlier valid one still applies, as in CSS.
  function swap(text) {
    return text.replace(DECLARATION, (all, part, value, important = '') => {
      if (part) return VALID[part].test(value) ? `--scroll-sync-${part}: ${value}${important}` : '';
      if (/^none$/i.test(value)) {
        return ['name', 'axis', 'mode'].map((p) => `--scroll-sync-${p}: ${INITIAL[p]}${important}`).join('; ');
      }
      const items = value.split(/\s*,\s*/).map((item) => ITEM.exec(item));
      if (items.some((item) => !item)) return '';
      return [
        `--scroll-sync-name: ${items.map((m) => m[1]).join(', ')}${important}`,
        `--scroll-sync-axis: ${items.map((m) => m[2] ?? 'both').join(', ')}${important}`,
        `--scroll-sync-mode: ${items.map((m) => m[3] ?? 'offset').join(', ')}${important}`,
      ].join('; ');
    });
  }

  // ---------------------------------------------------------------------------------------------------------------
  // §2 The properties, read back from the custom properties

  const css = (el) => getComputedStyle(el);
  const list = (el, part) => css(el).getPropertyValue(`--scroll-sync-${part}`).trim().split(/\s*,\s*/);

  // §2.1 Sync entries: the coordinated lists, with the axis and mode lists repeated to the length of the names.
  function syncEntries(el) {
    const names = list(el, 'name');
    if (!names[0] || names[0].toLowerCase() === 'none') return [];
    const axes = list(el, 'axis');
    const modes = list(el, 'mode');
    return names.map((name, i) => ({
      name,
      axis: axes[i % axes.length].toLowerCase(),
      mode: modes[i % modes.length].toLowerCase(),
    }));
  }

  // §2.2 x and y are whichever logical axis is horizontal or vertical.
  function coversAxis(el, keyword, axis) {
    if (keyword === 'both' || keyword === axis) return true;
    if (keyword !== 'x' && keyword !== 'y') return false;
    const horizontal = css(el).writingMode === 'horizontal-tb'; // Its inline axis is horizontal.
    return (keyword === 'x') === (horizontal ? axis === 'inline' : axis === 'block');
  }

  // §3 The entry that gives an element its group name on an axis: the last one that covers it.
  const entryFor = (el, axis) => syncEntries(el).findLast((entry) => coversAxis(el, entry.axis, axis));

  // §2.5 The sync scope: the nearest inclusive ancestor whose scroll-sync-scope is all or lists the name.
  // TODO: arronei: walks the DOM tree, not the flat tree, and ignores shadow roots.
  function syncScope(el, name) {
    for (let node = el; node; node = node.parentElement) {
      const scope = list(node, 'scope');
      if (scope[0].toLowerCase() === 'all' || scope.includes(name)) return node;
    }
    return el.ownerDocument;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // §4.1 Scroll offsets, measured from the start edge of each logical axis. Right-to-left and vertical-rl boxes have
  // negative scrollLeft (and bottom-to-top ones negative scrollTop), so each axis carries a sign.

  const X = { property: 'scrollLeft', option: 'left', size: 'Width' };
  const Y = { property: 'scrollTop', option: 'top', size: 'Height' };

  function axes(el) {
    const { writingMode, direction } = css(el);
    const inlineSign = (direction === 'rtl') !== (writingMode === 'sideways-lr') ? -1 : 1;
    return writingMode === 'horizontal-tb'
      ? { block: [Y, 1], inline: [X, inlineSign] }
      : { block: [X, writingMode.endsWith('-rl') ? -1 : 1], inline: [Y, inlineSign] };
  }

  // The synced box: the viewport for the root element.
  const syncedBox = (el) => (el === document.documentElement ? document.scrollingElement : el);

  function scrollOffsets(el) {
    const box = syncedBox(el);
    const result = {};
    for (const [axis, [physical, sign]] of Object.entries(axes(el))) {
      const max = box[`scroll${physical.size}`] - box[`client${physical.size}`];
      result[axis] = { offset: box[physical.property] * sign, max: Math.max(0, max), physical, sign };
    }
    return result;
  }

  // TODO: arronei: an event doesn't say which axes moved, so each element's offsets are kept from the last time the
  // polyfill saw them. Before that, an axis counts as moved if it isn't at its start.
  const START = { block: { offset: 0 }, inline: { offset: 0 } };
  const lastSeen = new WeakMap();

  let members = []; // Elements with sync entries, found again when the page changes.

  // §4.2 The group position. A box that is stopped at its end remembers how far the group has gone.
  const held = new WeakMap(); // element -> { block, inline }, each undefined or a number above the box's maximum
  function setHeld(el, axis, value) {
    const entry = held.get(el) ?? {};
    entry[axis] = value;
    held.set(el, entry);
  }

  // A scroll by a distance: one that follows the wheel, a touch, or a key that isn't Home or End.
  // TODO: arronei: scrollbar buttons count as scrolls to a position here, and a script's scroll within 200 ms of a
  // wheel or key event counts as a scroll by a distance. A scroll event doesn't say what caused it.
  let byDistanceUntil = 0;
  for (const type of ['wheel', 'touchmove', 'keydown']) {
    addEventListener(type, (event) => {
      byDistanceUntil = event.key === 'Home' || event.key === 'End' ? 0 : performance.now() + 200;
    }, { capture: true, passive: true });
  }

  // §4.4 The leader: the most recent source on an axis, or the first in tree order.
  const sourced = new WeakMap(); // element -> { block, inline }, each a count
  let sources = 0;
  const leader = (els, axis) => els.reduce((best, el) =>
    ((sourced.get(el)?.[axis] ?? 0) > (sourced.get(best)?.[axis] ?? 0) ? el : best));

  function syncedOn(a, b, axis) {
    const entry = entryFor(a, axis);
    const other = entryFor(b, axis);
    return entry && other?.name === entry.name && syncScope(a, entry.name) === syncScope(b, entry.name);
  }

  // §4.3 Synchronize scroll sync groups. `resync` is a list of axes to line up again without a scroll.
  function synchronize(source, resync) {
    let from = scrollOffsets(source);
    const before = lastSeen.get(source) ?? START;
    lastSeen.set(source, from);
    // Only the axes that moved. This also skips the scroll events that this function's own scrolls fire.
    const moved = (resync ?? ['block', 'inline'].filter((axis) => from[axis].offset !== before[axis].offset))
      .map((axis) => [axis, entryFor(source, axis)])
      .filter(([, entry]) => entry);
    if (!moved.length) return;

    const position = {};
    const back = {};
    for (const [axis] of moved) {
      const { offset, max, physical, sign } = from[axis];
      const was = held.get(source)?.[axis];
      position[axis] = offset;
      if (resync) {
        if (was !== undefined && offset === max) position[axis] = was;
        continue;
      }
      setHeld(source, axis, undefined);
      sourced.set(source, { ...sourced.get(source), [axis]: ++sources });
      if (was === undefined || offset === 0 || before[axis].offset !== max || before[axis].max !== max ||
        performance.now() > byDistanceUntil) continue;
      position[axis] = was - (max - offset);
      if (position[axis] > max) setHeld(source, axis, position[axis]);
      back[physical.option] = Math.min(position[axis], max) * sign;
    }
    if (Object.keys(back).length) {
      syncedBox(source).scrollTo({ ...back, behavior: 'instant' });
      from = scrollOffsets(source);
      lastSeen.set(source, from);
    }

    for (const target of members) {
      if (target === source || !target.isConnected) continue;
      const to = scrollOffsets(target);
      const options = {};
      for (const [axis, entry] of moved) {
        if (!syncedOn(source, target, axis)) continue;
        const { offset, max } = from[axis];
        const proportional = entry.mode === 'proportional' && entryFor(target, axis).mode === 'proportional';
        const value = proportional ? (max ? offset / max : 0) * to[axis].max : Math.min(position[axis], to[axis].max);
        setHeld(target, axis, !proportional && position[axis] > to[axis].max ? position[axis] : undefined);
        options[to[axis].physical.option] = value * to[axis].sign;
      }
      if (!Object.keys(options).length) continue;
      // TODO: arronei: a target with scroll-snap-type still snaps after this scroll; the spec says it must not.
      syncedBox(target).scrollTo({ ...options, behavior: 'instant' });
      lastSeen.set(target, scrollOffsets(target));
    }
  }

  // §4.4 Joining a group, and layout changes: line the group up again from its leader.
  // TODO: arronei: runs when the polyfill looks at the page again (a DOM change, a resize, or ScrollSync.update()),
  // not at every frame, and doesn't turn scroll anchoring off.
  let peersBefore = new Map(); // element -> { block: Set, inline: Set, max: { block, inline } }
  function settle() {
    const now = new Map();
    const changed = new Map(); // leader -> Set of axes
    for (const el of members) {
      const offsets = scrollOffsets(el);
      const entry = { max: {} };
      for (const axis of ['block', 'inline']) {
        entry[axis] = new Set(members.filter((other) => other !== el && syncedOn(el, other, axis)));
        entry.max[axis] = offsets[axis].max;
      }
      now.set(el, entry);
    }
    for (const [el, entry] of now) {
      const old = peersBefore.get(el);
      for (const axis of ['block', 'inline']) {
        const peers = [...entry[axis]];
        if (!peers.length) continue;
        const joined = (member) => {
          const then = peersBefore.get(member)?.[axis];
          return !then || [...now.get(member)[axis]].some((peer) => !then.has(peer));
        };
        let from;
        if (joined(el)) {
          const settled = peers.filter((peer) => !joined(peer));
          from = leader(settled.length ? settled : members.filter((m) => m === el || entry[axis].has(m)), axis);
        } else if (old.max[axis] !== entry.max[axis]) {
          setHeld(el, axis, undefined);
          from = leader(members.filter((m) => m === el || entry[axis].has(m)), axis);
        }
        if (from) changed.set(from, (changed.get(from) ?? new Set()).add(axis));
      }
    }
    peersBefore = now;
    for (const [from, axes] of changed) synchronize(from, [...axes]);
  }

  // §4.5 When to synchronize. Scroll events don't bubble, but a capturing listener on the document sees each one
  // outside shadow trees. The viewport's is fired at the document itself.
  // TODO: arronei: this runs when the scroll event fires, at the next frame, not while the source is scrolled. In
  // browsers that scroll on a separate thread, the targets are drawn a frame behind.
  document.addEventListener('scroll', (event) => {
    const source = event.target === document ? document.documentElement : event.target;
    if (members.includes(source)) synchronize(source);
  }, { capture: true, passive: true });

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets, and running

  const done = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el instanceof HTMLStyleElement) {
      if (!el.sheet || done.get(el) === el.textContent || !USES.test(el.textContent)) return;
      done.set(el, el.textContent = swap(el.textContent));
    } else if (el.href && !taken.has(el)) {
      taken.add(el);
      let text;
      try { text = await (await fetch(el.href)).text(); } catch { return; } // No CORS: can't be read.
      if (!USES.test(text)) return;
      const style = document.createElement('style');
      style.media = el.media;
      style.textContent = swap(text)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      done.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
      schedule();
    }
  }

  // TODO: arronei: reads every element's style on each change, which is O(n). Tracking only the elements that the
  // rewritten rules can match would be cheaper.
  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="scroll-sync" i]')) {
      const style = el.getAttribute('style');
      if (USES.test(style)) el.setAttribute('style', swap(style));
    }
    members = [...document.querySelectorAll('*')].filter((el) => syncEntries(el).length);
    settle();
    observer.takeRecords(); // Don't react to this script's own writes.
  }

  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    const run = () => { if (queued) { queued = false; update(); } };
    requestAnimationFrame(run);
    setTimeout(run, 50); // A background tab doesn't run animation frames.
  }

  const observer = new MutationObserver(schedule);
  observer.observe(document, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'id', 'hidden'],
  });
  addEventListener('DOMContentLoaded', update);
  addEventListener('resize', schedule); // Media queries can turn syncing on and off.

  window.ScrollSync = {
    // Re-read the style sheets and find the members again, for example after a change the observer can't see.
    update,
  };

  update();
})();
