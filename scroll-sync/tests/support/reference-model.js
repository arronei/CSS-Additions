// Reference model of the CSS Scroll Synchronization spec, for the mutation check of the conformance tests. NOT A
// POLYFILL: it re-reads every element's style on each scroll and frame. Swapped in for polyfill/scroll-sync.js only in
// a scratch copy.
(() => {
  'use strict';
  if (window.__model) return;
  window.__model = true;
  const AXES = ['block', 'inline'];
  const PARTS = ['name', 'axis', 'mode', 'scope'];
  const INITIAL = { name: 'none', axis: 'both', mode: 'offset', scope: 'none' };
  for (const part of PARTS) CSS.registerProperty({ name: `--scroll-sync-${part}`, syntax: '*', inherits: false, initialValue: INITIAL[part] });

  // --- Grammar -----------------------------------------------------------------------------------------------------
  const isName = (s) => /^--[\w-]+$/.test(s);
  const keyword = (set) => (s) => (set.includes(s.toLowerCase()) ? s.toLowerCase() : null);
  const axisOf = keyword(['block', 'inline', 'x', 'y', 'both']);
  const modeOf = keyword(['offset', 'proportional']);
  const items = (v) => v.trim().split(',').map((s) => s.trim());
  const all = (list) => (list.every((x) => x !== null) ? list.join(', ') : null);
  const parse = {
    name: (v) => (/^none$/i.test(v.trim()) ? 'none' : all(items(v).map((s) => (isName(s) ? s : null)))),
    axis: (v) => all(items(v).map(axisOf)),
    mode: (v) => all(items(v).map(modeOf)),
    scope: (v) => (/^(none|all)$/i.test(v.trim()) ? v.trim().toLowerCase() : all(items(v).map((s) => (isName(s) ? s : null)))),
  };
  function parseShorthand(v) {
    if (/^none$/i.test(v.trim())) return { name: 'none', axis: 'both', mode: 'offset' };
    const out = { name: [], axis: [], mode: [] };
    for (const item of items(v)) {
      const words = item.split(/\s+/);
      if (!isName(words[0])) return null;
      let i = 1;
      const axis = words[i] && axisOf(words[i]); if (axis) i++;
      const mode = words[i] && modeOf(words[i]); if (mode) i++;
      if (i !== words.length) return null;
      out.name.push(words[0]); out.axis.push(axis || 'both'); out.mode.push(mode || 'offset');
    }
    return { name: out.name.join(', '), axis: out.axis.join(', '), mode: out.mode.join(', ') };
  }
  function longhands(property, value) { // null when invalid
    const part = property.slice('scroll-sync-'.length);
    if (property === 'scroll-sync') return parseShorthand(value);
    const parsed = parse[part](value);
    return parsed === null ? null : { [part]: parsed };
  }
  function serializeShorthand(get) {
    const [names, axes, modes] = ['name', 'axis', 'mode'].map((p) => get(p));
    if (!names || !axes || !modes) return '';
    if (names === 'none') return axes === 'both' && modes === 'offset' ? 'none' : '';
    const [n, a, m] = [names, axes, modes].map((s) => s.split(', '));
    if (n.length !== a.length || n.length !== m.length) return '';
    return n.map((name, i) => [name, a[i] !== 'both' && a[i], m[i] !== 'offset' && m[i]].filter(Boolean).join(' ')).join(', ');
  }

  // --- CSSOM -------------------------------------------------------------------------------------------------------
  const PROPS = ['scroll-sync', ...PARTS.map((p) => `scroll-sync-${p}`)];
  const S = CSSStyleDeclaration.prototype;
  const nativeSet = S.setProperty, nativeGet = S.getPropertyValue, nativeRemove = S.removeProperty;
  const untag = (v) => v.replace(/__t\d+/g, '');
  S.getPropertyValue = function (p) {
    if (!PROPS.includes(p)) return nativeGet.call(this, p);
    const get = (part) => untag(nativeGet.call(this, `--scroll-sync-${part}`).trim());
    return p === 'scroll-sync' ? serializeShorthand(get) : get(p.slice(12));
  };
  S.setProperty = function (p, value, priority) {
    if (!PROPS.includes(p)) return nativeSet.call(this, p, value, priority);
    if (value === '') return void this.removeProperty(p);
    const set = longhands(p, value);
    if (set) for (const [part, v] of Object.entries(set)) nativeSet.call(this, `--scroll-sync-${part}`, v, priority);
  };
  S.removeProperty = function (p) {
    if (!PROPS.includes(p)) return nativeRemove.call(this, p);
    for (const part of p === 'scroll-sync' ? ['name', 'axis', 'mode'] : [p.slice(12)]) nativeRemove.call(this, `--scroll-sync-${part}`);
  };
  const camel = (p) => p.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  for (const p of PROPS) for (const key of [p, camel(p)]) {
    Object.defineProperty(S, key, { get() { return this.getPropertyValue(p); }, set(v) { this.setProperty(p, v); }, configurable: true, enumerable: true });
  }
  const cssText = Object.getOwnPropertyDescriptor(S, 'cssText');
  Object.defineProperty(S, 'cssText', { ...cssText, set(v) { cssText.set.call(this, swap(v, 0)); } });
  const supports = CSS.supports;
  CSS.supports = (...args) => {
    const [p, v] = args.length === 2 ? args : /^\s*(scroll-sync[a-z-]*)\s*:(.*)$/.exec(args[0])?.slice(1) ?? [];
    return PROPS.includes(p) ? !!longhands(p, v) : supports.apply(CSS, args);
  };
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (frames, options) {
    const mapped = { ...frames };
    for (const part of PARTS) {
      const key = camel(`scroll-sync-${part}`);
      if (key in mapped) { mapped[`--scroll-sync-${part}`] = mapped[key]; delete mapped[key]; }
    }
    return animate.call(this, mapped, options);
  };

  // --- Style sheets and style attributes, with tree-scoped names ---------------------------------------------------
  const DECL = /(?<![-\w])scroll-sync(?:-(?:name|axis|mode|scope))?\s*:\s*[^;}]*/gi;
  function swap(text, tree) {
    return text.replace(DECL, (decl) => {
      const colon = decl.indexOf(':');
      const set = longhands(decl.slice(0, colon).trim().toLowerCase(), decl.slice(colon + 1));
      if (!set) return '';
      return Object.entries(set).map(([part, v]) => `--scroll-sync-${part}: ${tree ? v.replace(/--[\w-]+|^all$/g, (n) => `${n}__t${tree}`) : v}`).join('; ');
    });
  }
  const roots = [];
  const attach = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) { const root = attach.call(this, init); roots.push(root); return root; };
  function rewrite() {
    [document, ...roots].forEach((root, tree) => {
      for (const style of root.querySelectorAll('style')) {
        if (/(?<![-\w])scroll-sync/i.test(style.textContent)) style.textContent = swap(style.textContent, tree);
      }
      for (const el of root.querySelectorAll('[style*="scroll-sync" i]')) {
        const text = el.getAttribute('style');
        if (/(?<![-\w])scroll-sync/i.test(text)) el.setAttribute('style', swap(text, tree));
      }
    });
  }
  const flatParent = (el) => el.assignedSlot ?? (el.parentNode instanceof ShadowRoot ? el.parentNode.host : el.parentElement);
  function* flatTreeOrder(node) { // shadow-including tree order
    for (const el of node.children) {
      yield el;
      if (el.shadowRoot) yield* flatTreeOrder(el.shadowRoot);
      yield* flatTreeOrder(el);
    }
  }

  // --- Boxes, axes, entries ----------------------------------------------------------------------------------------
  const root = document.documentElement;
  const css = (el) => getComputedStyle(el);
  const raw = (el, part) => nativeGet.call(css(el), `--scroll-sync-${part}`).trim();
  const list = (el, part) => raw(el, part).split(/\s*,\s*/);
  const boxOf = (el) => {
    if (el === root) return document.scrollingElement;
    const { overflowX, display } = css(el);
    if (display === 'none' || display === 'contents' || !el.getClientRects().length) return null;
    if (el === document.body && css(root).overflowX === 'visible') return null; // Goes to the viewport.
    return /^(hidden|auto|scroll)$/.test(overflowX) ? el : null;
  };
  const writing = (el) => css(el === root && document.body ? document.body : el);
  const X = { prop: 'scrollLeft', size: 'Width', other: 'left' }, Y = { prop: 'scrollTop', size: 'Height', other: 'top' };
  function physical(el) {
    const { writingMode, direction } = writing(el);
    const inlineSign = (direction === 'rtl') !== (writingMode === 'sideways-lr') ? -1 : 1;
    return writingMode === 'horizontal-tb' ? { block: [Y, 1], inline: [X, inlineSign] }
      : { block: [X, writingMode.endsWith('-rl') ? -1 : 1], inline: [Y, inlineSign] };
  }
  const desc = { scrollTop: Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop'), scrollLeft: Object.getOwnPropertyDescriptor(Element.prototype, 'scrollLeft') };
  const nativeScrollTo = Element.prototype.scrollTo;
  let predicted = null; // Where a scroll that a script is about to make puts a box, so that its group moves first.
  function read(el) {
    const box = boxOf(el);
    if (!box) return null;
    const out = {};
    for (const [axis, [phys, sign]] of Object.entries(physical(el))) {
      out[axis] = { offset: (predicted?.el === el && predicted.prop === phys.prop ? predicted.value : desc[phys.prop].get.call(box)) * sign || 0, max: Math.max(0, box[`scroll${phys.size}`] - box[`client${phys.size}`]), phys, sign };
    }
    return out;
  }
  function entryFor(el, axis) {
    const names = list(el, 'name');
    if (names[0] === 'none') return null;
    const axes = list(el, 'axis'), modes = list(el, 'mode');
    const horizontal = writing(el).writingMode === 'horizontal-tb';
    const logical = (k) => (k === 'x' ? (horizontal ? 'inline' : 'block') : k === 'y' ? (horizontal ? 'block' : 'inline') : k);
    return names.map((name, i) => ({ name, axis: logical(axes[i % axes.length]), mode: modes[i % modes.length] }))
      .findLast((e) => e.axis === 'both' || e.axis === axis) ?? null;
  }
  function scopeOf(el, name) {
    for (let node = el; node; node = flatParent(node)) {
      const scope = list(node, 'scope');
      if (scope.includes(name) || scope[0] === `all${/__t\d+$/.exec(name)?.[0] ?? ''}`) return node; // all: of its own tree.
    }
    return document;
  }

  // --- State -------------------------------------------------------------------------------------------------------
  let members = []; // [{ el, block: {name, mode, scope}, inline }]
  const lastSeen = new Map(), held = new Map(), scrolled = new Map();
  let count = 0;
  const heldOf = (el) => held.get(el) ?? held.set(el, {}).get(el);
  const sameGroup = (a, b) => !!a && !!b && a.name === b.name && a.scope === b.scope;
  const synced = (a, b, axis) => sameGroup(a[axis], b[axis]);
  const peersOf = (m, axis) => members.filter((o) => o !== m && synced(m, o, axis));
  const inOrder = (ms) => members.filter((m) => ms.includes(m));
  const mark = (el, axis) => scrolled.set(el, { ...scrolled.get(el), [axis]: ++count });
  const leader = (all, axis) => {
    const ms = all.filter((m) => read(m.el)[axis].max > 0);
    return (ms.length ? ms : all).reduce((best, m) => ((scrolled.get(m.el)?.[axis] ?? 0) > (scrolled.get(best.el)?.[axis] ?? 0) ? m : best));
  };
  const changedAxes = (before, now) => AXES.filter((axis) => Math.abs(before[axis].offset - now[axis].offset) > 0.01);

  function collect() {
    rewrite();
    const before = new Map(members.map((m) => [m.el, m]));
    members = [];
    for (const el of [root, ...flatTreeOrder(root)]) {
      if (raw(el, 'name') === 'none') continue;
      const at = read(el);
      if (!at) continue;
      const m = { el };
      for (const axis of AXES) {
        const entry = entryFor(el, axis);
        m[axis] = entry && { name: entry.name, mode: entry.mode, scope: scopeOf(el, entry.name) };
        if (!sameGroup(before.get(el)?.[axis], m[axis])) heldOf(el)[axis] = undefined;
      }
      if (!before.has(el)) lastSeen.set(el, at);
      members.push(m);
    }
    keepStill();
  }

  // --- Snapping and anchoring --------------------------------------------------------------------------------------
  const forced = new Map(); // el -> the scroll-snap-type and overflow-anchor this model wrote
  const setIf = (el, p, v) => { if (nativeGet.call(el.style, p) !== v) v ? nativeSet.call(el.style, p, v) : nativeRemove.call(el.style, p); };
  function free(el) {
    const f = forced.get(el);
    if (!f) return;
    if (nativeGet.call(el.style, 'scroll-snap-type') === f.wrote) setIf(el, 'scroll-snap-type', f.snap);
    forced.delete(el);
  }
  function keepStill(except, exceptAxes = AXES) {
    const live = new Set(members.map((m) => m.el));
    for (const el of forced.keys()) if (!live.has(el)) { free(el); setIf(el, 'overflow-anchor', ''); }
    for (const m of members) {
      const follows = AXES.filter((axis) => {
        const peers = peersOf(m, axis);
        if (!peers.length || (m === except && exceptAxes.includes(axis))) return false;
        return leader(inOrder([m, ...peers]), axis) !== m;
      });
      setIf(m.el, 'overflow-anchor', peersOf(m, 'block').length ? 'none' : '');
      free(m.el);
      const type = css(m.el).scrollSnapType;
      for (const axis of AXES) if (heldOf(m.el)[axis] !== undefined && !follows.includes(axis) && !(m === except && exceptAxes.includes(axis))) follows.push(axis);
      if (type === 'none' || !follows.length) continue;
      const [kind, strictness = 'proximity'] = type.split(' ');
      const { block: [b] } = physical(m.el);
      const covers = AXES.filter((axis) => kind === 'both' || kind === axis || (kind === 'x') === ((axis === 'block') === (b === X)) && (kind === 'x' || kind === 'y'));
      const left = covers.filter((axis) => !follows.includes(axis));
      const wrote = left.length ? `${left[0]} ${strictness}` : 'none';
      const snap = nativeGet.call(m.el.style, 'scroll-snap-type');
      nativeSet.call(m.el.style, 'scroll-snap-type', wrote);
      forced.set(m.el, { snap, wrote: nativeGet.call(m.el.style, 'scroll-snap-type') });
    }
  }

  // --- The algorithm -----------------------------------------------------------------------------------------------
  const place = (el, to) => nativeScrollTo.call(boxOf(el), { ...to, behavior: 'instant' });
  const running = new Set(); // Boxes with a smooth scroll running.
  const groupPosition = (el, axis) => heldOf(el)[axis] ?? read(el)[axis].offset;
  const proportional = (a, b, axis) => a[axis].mode === 'proportional' && b[axis].mode === 'proportional';
  const groupRange = (m, axis) => Math.max(...[m, ...peersOf(m, axis).filter((p) => !proportional(m, p, axis))].map((p) => read(p.el)[axis].max));

  // "Move a member": target, to match source, with the group position for each axis in positions.
  function move(target, source, positions) {
    const from = read(source.el), at = read(target.el);
    const to = {};
    for (const [axis, position] of Object.entries(positions)) {
      if (!synced(source, target, axis)) continue;
      const { max, phys, sign, offset } = at[axis];
      let value;
      if (proportional(source, target, axis)) {
        value = (from[axis].max ? from[axis].offset / from[axis].max : 0) * max;
        heldOf(target.el)[axis] = undefined;
      } else {
        value = Math.min(position, max);
        heldOf(target.el)[axis] = position > max ? position : undefined;
      }
      if (Math.abs(value - offset) > 0.01 || running.has(target.el)) to[phys.other] = value * sign;
    }
    if (Object.keys(to).length) place(target.el, to);
    running.delete(target.el);
    lastSeen.set(target.el, read(target.el));
  }

  // "Synchronize", with the new group positions of the source, for a script's scroll, a layout scroll, or a scroll by
  // a distance, which byDistance() below finds.
  function synchronize(source, positions) {
    for (const axis of Object.keys(positions)) mark(source.el, axis);
    keepStill();
    lastSeen.set(source.el, read(source.el));
    for (const target of members) if (target !== source) move(target, source, positions);
  }

  // Finds the members whose offset changed since the last look, and synchronizes from them.
  function detect() {
    collect();
    for (const m of members) {
      const before = lastSeen.get(m.el), now = read(m.el);
      const positions = {};
      for (const axis of changedAxes(before, now)) {
        const layout = before[axis].max !== now[axis].max; // Clamped, or scroll anchoring.
        if (layout) continue; // Left to the joining steps.
        heldOf(m.el)[axis] = undefined;
        positions[axis] = now[axis].offset;
      }
      if (Object.keys(positions).length) synchronize(m, positions);
      else lastSeen.set(m.el, now);
    }
  }

  // A scroll by a distance, with the wheel or a key, that starts or ends beyond the box's own range. Others need no
  // help: the group position is the box's offset. Returns whether the group position changed.
  function byDistance(m, axis, distance) {
    const { offset, max, phys, sign } = read(m.el)[axis];
    const was = groupPosition(m.el, axis), range = groupRange(m, axis);
    if (!m[axis] || !peersOf(m, axis).length || (heldOf(m.el)[axis] === undefined && offset + distance <= max)) return false;
    const position = Math.min(range, Math.max(0, was + distance));
    if (position === was) return false;
    heldOf(m.el)[axis] = position > max ? position : undefined;
    place(m.el, { [phys.other]: Math.min(position, max) * sign });
    synchronize(m, { [axis]: position });
    return true;
  }
  function onUserScroll(event, distances) {
    detect();
    const el = event.composedPath().find((node) => members.some((m) => m.el === node && boxOf(node) && /auto|scroll/.test(css(node).overflowY)));
    const m = members.find((x) => x.el === el);
    if (!m) return;
    const on = physical(el);
    for (const axis of AXES) {
      const distance = distances[on[axis][0].other] * on[axis][1];
      if (distance && byDistance(m, axis, distance)) event.preventDefault();
    }
  }
  addEventListener('wheel', (e) => onUserScroll(e, { left: e.deltaX, top: e.deltaY }), { capture: true, passive: false });
  addEventListener('keydown', (e) => {
    const page = 0.875 * (e.target.clientHeight ?? 0);
    const top = { ArrowUp: -40, ArrowDown: 40, PageUp: -page, PageDown: page, ' ': e.shiftKey ? -page : page }[e.key] ?? 0;
    const left = { ArrowLeft: -40, ArrowRight: 40 }[e.key] ?? 0;
    if (top || left) onUserScroll(e, { left, top });
  }, { capture: true });

  let last = new Map(); // el -> what the joining steps saw: { block: {name, scope}, inline, max }
  function joining() {
    const joined = (m, axis) => !!m[axis] && !sameGroup(last.get(m.el)?.[axis], m[axis]);
    const changed = [];
    for (const m of members) for (const axis of AXES) {
      const then = last.get(m.el), { max, phys, sign, offset } = read(m.el)[axis];
      const rangeChanged = !!then && then.max[axis] !== max;
      const was = heldOf(m.el)[axis];
      if (rangeChanged && was !== undefined) {
        if (Math.min(was, max) !== offset) place(m.el, { [phys.other]: Math.min(was, max) * sign });
        lastSeen.set(m.el, read(m.el));
        if (was <= max) heldOf(m.el)[axis] = undefined;
      }
      const group = inOrder([m, ...peersOf(m, axis)]);
      if (!m[axis] || group.length < 2) continue;
      if (!joined(m, axis) && !rangeChanged) continue;
      const settled = group.filter((p) => !joined(p, axis));
      const lead = leader(settled.length ? settled : group, axis);
      if (!changed.some(([l, a]) => l === lead && a === axis)) changed.push([lead, axis]);
    }
    for (const [lead, axis] of changed) {
      const positions = { [axis]: groupPosition(lead.el, axis) };
      for (const target of members) if (target !== lead) move(target, lead, positions);
    }
    last = new Map(members.map((m) => [m.el, { block: m.block, inline: m.inline, max: { block: read(m.el).block.max, inline: read(m.el).inline.max } }]));
  }
  // The joining steps run after the frame's layout and before it is drawn, which is when resize observations are
  // delivered, so an element of this model's own changes size in each frame.
  const ticker = document.createElement('div');
  ticker.style.cssText = 'position: fixed; visibility: hidden; height: 0; width: 1px';
  new ResizeObserver(() => { detect(); joining(); }).observe(ticker);
  root.append(ticker);

  // --- Hooks -------------------------------------------------------------------------------------------------------
  const nativeFrame = window.requestAnimationFrame.bind(window);
  let stepped = -1;
  window.requestAnimationFrame = (callback) => nativeFrame((now) => {
    if (now !== stepped) { stepped = now; detect(); ticker.style.width = ticker.style.width === '1px' ? '2px' : '1px'; }
    callback(now);
  });
  document.addEventListener('scroll', () => detect(), true);
  attachListener();
  function attachListener() {
    const attach2 = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) { const r = attach2.call(this, init); r.addEventListener('scroll', () => detect(), true); return r; };
  }
  // A scroll from script: the box leads on the axes it may move, so it may snap.
  function scripted(el, axes, act, smooth) {
    detect(); // What layout did before this scroll.
    const target = el === document.scrollingElement ? root : el;
    const m = members.find((x) => x.el === target);
    if (m) keepStill(m, AXES.filter((axis) => axes.includes(physical(target)[axis][0].other)));
    const before = m ? null : read(target);
    const result = act();
    if (m && smooth) running.add(target);
    if (before) for (const axis of changedAxes(before, read(target))) mark(target, axis); // It isn't in a group, but may join one.
    detect();
    return result;
  }
  for (const [prop, side] of [['scrollTop', 'top'], ['scrollLeft', 'left']]) {
    Object.defineProperty(Element.prototype, prop, { ...desc[prop], set(v) {
      scripted(this, [side], () => {
        const el = this === document.scrollingElement ? root : this;
        const m = members.find((x) => x.el === el);
        const axis = m && AXES.find((a) => physical(el)[a][0].prop === prop);
        if (m && css(el).scrollBehavior === 'auto' && css(el).scrollSnapType === 'none') {
          const { max, sign } = read(el)[axis];
          const value = Math.min(max, Math.max(0, v * sign)) * sign;
          if (Math.abs(desc[prop].get.call(this) - value) > 0.01) {
            predicted = { el, prop, value };
            try { heldOf(el)[axis] = undefined; synchronize(m, { [axis]: value * sign }); } finally { predicted = null; }
          }
        }
        desc[prop].set.call(this, v);
      });
    } });
  }
  const sides = (args) => (typeof args[0] === 'object' ? ['top', 'left'].filter((s) => s in args[0]) : ['top', 'left']);
  for (const name of ['scrollTo', 'scroll', 'scrollBy']) {
    const native = Element.prototype[name], nativeWindow = window[name];
    Element.prototype[name] = function (...args) { return scripted(this, sides(args), () => native.apply(this, args), args[0]?.behavior === 'smooth'); };
    window[name] = (...args) => scripted(document.scrollingElement, sides(args), () => nativeWindow.apply(window, args));
  }
  new MutationObserver(() => rewrite()).observe(document, { subtree: true, childList: true });
  collect();
})();
