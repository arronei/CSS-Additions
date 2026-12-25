// Polyfill for CSS Scroll Synchronization: https://arronei.github.io/CSS-Additions/scroll-sync/spec/
//
// Browsers drop the scroll-sync properties, so this script rewrites them in the page's style sheets and style
// attributes to registered custom properties: `scroll-sync-name` becomes `--scroll-sync-name`, and so on, and the
// `scroll-sync` shorthand is expanded to the three longhands. It reads their computed values to find each element's
// sync entries, and copies scroll positions by the spec's algorithm when a scroll event fires.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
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

  // The style that gives an element's synced box its writing mode. The viewport's comes from the body.
  const writing = (el) => css(el === document.documentElement && document.body ? document.body : el);

  // §2.2 x and y are whichever logical axis is horizontal or vertical.
  function coversAxis(el, keyword, axis) {
    if (keyword === 'both' || keyword === axis) return true;
    if (keyword !== 'x' && keyword !== 'y') return false;
    const horizontal = writing(el).writingMode === 'horizontal-tb'; // Its inline axis is horizontal.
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

  const AXES = ['block', 'inline'];
  const X = { property: 'scrollLeft', option: 'left', size: 'Width' };
  const Y = { property: 'scrollTop', option: 'top', size: 'Height' };

  function axes(el) {
    const { writingMode, direction } = writing(el);
    const inlineSign = (direction === 'rtl') !== (writingMode === 'sideways-lr') ? -1 : 1;
    return writingMode === 'horizontal-tb'
      ? { block: [Y, 1], inline: [X, inlineSign] }
      : { block: [X, writingMode.endsWith('-rl') ? -1 : 1], inline: [Y, inlineSign] };
  }

  // §3 The synced box: the viewport for the root element. Another element has one if its box is a scroll container.
  const syncedBox = (el) => (el === document.documentElement ? document.scrollingElement ?? el : el);
  const hasSyncedBox = (el) => el === document.documentElement ||
    (!/visible|clip/.test(css(el).overflow) && el.getClientRects().length > 0);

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

  let members = []; // Elements with sync entries and a synced box, found again when the page changes.

  // §4.2 The group position. A box that is stopped at its end remembers how far the group has gone.
  const held = new WeakMap(); // element -> { block, inline }, each undefined or a number above the box's maximum
  function setHeld(el, axis, value) {
    const entry = held.get(el) ?? {};
    entry[axis] = value;
    held.set(el, entry);
  }
  // The held offset, or undefined for none. It is dropped once the box can scroll that far.
  function heldOffset(el, axis, max) {
    const value = held.get(el)?.[axis];
    return value > max ? value : undefined;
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

  // §4.5 The leader: the one scrolled most recently on an axis, in a group or not, or the first in tree order. Those with
  // nothing to scroll are passed over.
  const scrolled = new WeakMap(); // element -> { block, inline }, each a count
  let scrolls = 0;
  const mark = (el, axis) => scrolled.set(el, { ...scrolled.get(el), [axis]: ++scrolls });
  function leader(els, axis) {
    const able = els.filter((el) => scrollOffsets(el)[axis].max > 0);
    return (able.length ? able : els).reduce((best, el) =>
      ((scrolled.get(el)?.[axis] ?? 0) > (scrolled.get(best)?.[axis] ?? 0) ? el : best));
  }

  function syncedOn(a, b, axis) {
    const entry = entryFor(a, axis);
    const other = entryFor(b, axis);
    return entry && other?.name === entry.name && syncScope(a, entry.name) === syncScope(b, entry.name);
  }
  const proportionalOn = (a, b, axis) =>
    entryFor(a, axis).mode === 'proportional' && entryFor(b, axis).mode === 'proportional';

  // §4.2 The group range: how far the group can go, for a box stopped at its end.
  const groupRange = (el, axis) => Math.max(...members
    .filter((other) => other === el || (syncedOn(el, other, axis) && !proportionalOn(el, other, axis)))
    .map((other) => scrollOffsets(other)[axis].max));

  // §4.3 Move a member: `target`, to match `source`, given the group position on each axis.
  function move(target, source, positions) {
    if (!target.isConnected) return;
    const from = scrollOffsets(source);
    const to = scrollOffsets(target);
    const options = {};
    for (const [axis, position] of Object.entries(positions)) {
      if (!syncedOn(source, target, axis)) continue;
      const { offset, max } = from[axis];
      const proportional = proportionalOn(source, target, axis);
      const value = proportional ? (max ? offset / max : 0) * to[axis].max : Math.min(position, to[axis].max);
      setHeld(target, axis, !proportional && position > to[axis].max ? position : undefined);
      options[to[axis].physical.option] = value * to[axis].sign;
    }
    if (!Object.keys(options).length) return;
    // TODO: arronei: a target with scroll-snap-type still snaps after this scroll; the spec says it must not.
    syncedBox(target).scrollTo({ ...options, behavior: 'instant' });
    lastSeen.set(target, scrollOffsets(target));
  }

  // §4.3 Synchronize scroll sync groups, from an element that got scrolled. One that is in no group only becomes the one
  // scrolled last, in case it joins a group later.
  function synchronize(source) {
    const from = scrollOffsets(source);
    const before = lastSeen.get(source) ?? START;
    lastSeen.set(source, from);
    const positions = {};
    const back = {};
    for (const axis of AXES) {
      const { offset, max, physical, sign } = from[axis];
      // Only the axes that moved. This also skips the scroll events that this script's own scrolls fire.
      if (offset === before[axis].offset) continue;
      // A layout scroll: the box was clamped to the end of a smaller range, or scroll anchoring moved it by as much as its
      // range changed. settle() lines the group up again.
      // TODO: arronei: scroll anchoring stays on in synced panes, so the leader keeps its adjustment.
      const grew = max - before[axis].max;
      const distance = offset - before[axis].offset;
      if ((grew < 0 && distance < 0 && offset >= max - 1) || (grew && distance === grew && offset < max - 1)) {
        schedule();
        continue;
      }
      mark(source, axis);
      if (!members.includes(source) || !entryFor(source, axis)) continue;
      // Find the new group position.
      const was = heldOffset(source, axis, max);
      positions[axis] = offset;
      if (was === undefined) continue;
      if (performance.now() > byDistanceUntil) {
        setHeld(source, axis, undefined);
      } else {
        // TODO: arronei: the distance is the one that the box moved by, so a scroll by more than its range moves the
        // group by less than it should, and one that starts at the box's end isn't seen at all.
        positions[axis] = Math.min(groupRange(source, axis), Math.max(0, was + distance));
        setHeld(source, axis, positions[axis] > max ? positions[axis] : undefined);
        back[physical.option] = Math.min(positions[axis], max) * sign;
      }
    }
    if (Object.keys(back).length) {
      syncedBox(source).scrollTo({ ...back, behavior: 'instant' });
      lastSeen.set(source, scrollOffsets(source));
    }
    for (const target of members) if (target !== source) move(target, source, positions);
  }

  // §4.5 Joining a group, and layout changes: line the group up again with its leader, when an element has a group name or
  // a scope that it didn't have before, gets a box, or can scroll more or less far than before.
  // TODO: arronei: runs when the polyfill looks at the page again (a DOM change, a resize, or ScrollSync.update()),
  // not in every frame.
  let groupsBefore = new Map(); // element -> { block, inline }, each { name, scope, max }, with no name for no group
  const sameGroup = (a, b) => a?.name && b?.name === a.name && b.scope === a.scope;
  function settle() {
    const before = groupsBefore;
    groupsBefore = new Map(members.map((el) => {
      const offsets = scrollOffsets(el);
      return [el, Object.fromEntries(AXES.map((axis) => {
        const name = entryFor(el, axis)?.name;
        return [axis, { name, scope: name && syncScope(el, name), max: offsets[axis].max }];
      }))];
    }));
    const joined = (el, axis) => groupsBefore.get(el)[axis].name && !sameGroup(before.get(el)?.[axis], groupsBefore.get(el)[axis]);
    const resized = (el, axis) => before.has(el) && before.get(el)[axis].max !== groupsBefore.get(el)[axis].max;

    const changed = { block: new Set(), inline: new Set() }; // The leaders to line their groups up with.
    for (const el of members) {
      for (const axis of AXES) {
        const { max, physical, sign } = scrollOffsets(el)[axis];
        if (!sameGroup(before.get(el)?.[axis], groupsBefore.get(el)[axis])) setHeld(el, axis, undefined);
        const was = held.get(el)?.[axis];
        if (was !== undefined && resized(el, axis)) {
          syncedBox(el).scrollTo({ [physical.option]: Math.min(was, max) * sign, behavior: 'instant' });
          if (was <= max) setHeld(el, axis, undefined);
          lastSeen.set(el, scrollOffsets(el));
        }
        const seen = lastSeen.get(el)?.[axis];
        if (seen && seen.offset === scrollOffsets(el)[axis].offset) seen.max = max; // Nothing scrolled.

        if (!joined(el, axis) && !resized(el, axis)) continue;
        const group = members.filter((other) => other === el || syncedOn(el, other, axis));
        if (group.length < 2) continue;
        const settled = group.filter((other) => !joined(other, axis));
        changed[axis].add(leader(settled.length ? settled : group, axis));
      }
    }
    for (const axis of AXES) {
      for (const from of changed[axis]) {
        const { offset, max } = scrollOffsets(from)[axis];
        const positions = { [axis]: heldOffset(from, axis, max) ?? offset };
        for (const target of members) if (target !== from) move(target, from, positions);
      }
    }
  }

  // §4.4 When to synchronize. Scroll events don't bubble, but a capturing listener on the document sees each one
  // outside shadow trees. The viewport's is fired at the document itself.
  // TODO: arronei: this runs when the scroll event fires, at the next frame, not while the source is scrolled. In
  // browsers that scroll on a separate thread, the targets are drawn a frame behind.
  document.addEventListener('scroll', (event) => {
    const source = event.target === document ? document.documentElement : event.target;
    synchronize(source);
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
    members = [...document.querySelectorAll('*')].filter((el) => syncEntries(el).length && hasSyncedBox(el));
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
