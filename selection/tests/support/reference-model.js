// Reference model of the script-visible behavior of the `selection` property. NOT A POLYFILL, and no test or page
// loads it: the proposal's polyfill is ../../polyfill/selection.js.
//
// It exists to check the tests themselves (the mutation check in ../REQUIREMENTS.md). Put in place of the polyfill, in
// a scratch copy of the repository, for a `node tools/run-tests.mjs --polyfill selection` run, it should pass every
// subtest, and a broken copy of it (a mutant) should fail at least one. It is written from the spec
// (https://arronei.github.io/CSS-Additions/selection/spec/), not from the polyfill, and cuts corners that a browser
// can't: it walks the whole document for every selection, reads only <style> elements and style attributes, moves by
// key only in left-to-right text, and patches the CSSOM.
(() => {
  'use strict';
  if (CSS.supports('selection', 'skip')) return;

  // ------------------------------------------------------------------------------------------------------------------
  // The property (#property): a registered custom property, and a CSSOM that calls it `selection`.
  const PROP = '--selection-model';
  CSS.registerProperty({ name: PROP, syntax: 'individual | atomic | skip', inherits: false, initialValue: 'individual' });
  const VALUE = /^\s*(individual|atomic|skip|initial|inherit|unset|revert|revert-layer)\s*$/i;
  const parse = (value) => VALUE.exec(value)?.[1].toLowerCase() ?? null;

  const supports = CSS.supports.bind(CSS);
  CSS.supports = (property, value) => {
    if (value === undefined) {
      const declaration = /^\s*\(?\s*selection\s*:(.*?)\)?\s*$/i.exec(property);
      return declaration ? parse(declaration[1]) !== null : supports(property);
    }
    return property.toLowerCase() === 'selection' ? parse(value) !== null : supports(property, value);
  };
  const style = CSSStyleDeclaration.prototype;
  const { getPropertyValue, setProperty, removeProperty } = style;
  const mapped = (name) => (String(name).toLowerCase() === 'selection' ? PROP : name);
  style.getPropertyValue = function(name) { return getPropertyValue.call(this, mapped(name)); };
  style.removeProperty = function(name) { return removeProperty.call(this, mapped(name)); };
  style.setProperty = function(name, value, ...rest) {
    if (mapped(name) !== PROP) return setProperty.call(this, name, value, ...rest);
    if (value === '') return void removeProperty.call(this, PROP);
    const keyword = parse(value);
    if (keyword) setProperty.call(this, PROP, keyword, ...rest);
  };
  Object.defineProperty(style, 'selection', {
    configurable: true, enumerable: true,
    get() { return this.getPropertyValue('selection'); },
    set(value) { this.setProperty('selection', value); },
  });
  const { animate } = Element.prototype;
  Element.prototype.animate = function(frames, options) {
    if (frames?.selection) {
      const { selection, ...rest } = frames;
      frames = { ...rest, [PROP]: selection };
    }
    return animate.call(this, frames, options);
  };

  const roots = new Set([document]);
  function rewrite() {
    for (const root of roots) {
      for (const el of root.querySelectorAll('style')) {
        const text = el.textContent.replace(/(^|[{;\s])selection(\s*:)/gi, `$1${PROP}$2`);
        if (text !== el.textContent) el.textContent = text;
      }
      for (const el of root.querySelectorAll('[style*="selection" i]')) {
        const value = /(?:^|;)\s*selection\s*:\s*([a-z-]+)/i.exec(el.getAttribute('style'))?.[1];
        if (value) el.style.setProperty('selection', value);
      }
    }
  }
  const observe = (root) => new MutationObserver(() => { rewrite(); update(); })
    .observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
  const { attachShadow } = Element.prototype;
  Element.prototype.attachShadow = function(init) {
    const root = attachShadow.call(this, init);
    roots.add(root);
    observe(root);
    return root;
  };

  // ------------------------------------------------------------------------------------------------------------------
  // The tree
  const value_of = (el) => getPropertyValue.call(getComputedStyle(el), PROP).trim();
  const parent_of = (node) => node.assignedSlot ?? node.parentNode ?? node.host ?? null; // In the flat tree.
  function* ancestors(node) { // In the flat tree, inclusive, elements only.
    for (; node; node = parent_of(node)) if (node.nodeType === Node.ELEMENT_NODE) yield node;
  }
  const contains = (el, node) => [...ancestors(node)].includes(el);
  const is_host = (el) => (el.parentNode === document && document.designMode === 'on') ||
    ['', 'true', 'plaintext-only'].includes(el.getAttribute('contenteditable')?.toLowerCase());
  const in_host = (node) => [...ancestors(node)].some(is_host);
  const is_text_control = (el) => el.matches('input, textarea');
  const is_replaced = (el) => el.matches('img, video, canvas, iframe, object, embed');
  const is_atomic = (el) => value_of(el) === 'atomic' && !is_host(el) && !is_text_control(el) && !is_replaced(el) &&
    getComputedStyle(el).userSelect !== 'all';
  // The atomic unit a node is in (#terms), for a selection with this anchor: the outermost atomic element, but not one
  // around an editing host that the anchor is in (#atomic).
  const unit_of = (node, anchor = node) => [...ancestors(node)].filter((el) => is_atomic(el) && !has_host_of(el, anchor)).at(-1) ?? null;
  const has_host_of = (unit, anchor) => [...ancestors(anchor)].some((el) => el !== unit && is_host(el) && contains(unit, el));
  // Whether an element is skipped by a selection with this anchor (#skip).
  const is_skipped = (el, anchor) => value_of(el) === 'skip' && !contains(el, anchor) && !in_host(el);
  const skipped_around = (node, anchor) => [...ancestors(node)].filter((el) => is_skipped(el, anchor)).at(-1) ?? null;
  function all_elements(root = document, found = []) {
    for (const el of root.querySelectorAll('*')) {
      found.push(el);
      if (el.shadowRoot) all_elements(el.shadowRoot, found);
    }
    return found;
  }

  const index = (el) => [...el.parentNode.childNodes].indexOf(el);
  const before = (el) => [el.parentNode, index(el)];
  const after = (el) => [el.parentNode, index(el) + 1];
  // -1, 0, or 1: where the point a is from the point b. Points in different trees are compared at the host.
  function compare(a, b) {
    const range = document.createRange();
    while (a[0].getRootNode() !== b[0].getRootNode()) {
      const from = a[0].getRootNode() === document ? b : a;
      const moved = before(from[0].getRootNode().host);
      if (from === a) a = moved; else b = moved;
    }
    range.setStart(...b);
    return range.comparePoint(...a);
  }
  // The text between two points, in order.
  function text_between(a, b) {
    const range = document.createRange();
    range.setStart(...a);
    range.setEnd(...b);
    return range.toString();
  }
  const nothing_between = (a, b) => (compare(a, b) <= 0 ? text_between(a, b) : text_between(b, a)) === '';

  // ------------------------------------------------------------------------------------------------------------------
  // The selection, with its real ends, which can be in shadow trees.
  const native_string = Selection.prototype.toString;
  const native_set = Selection.prototype.setBaseAndExtent;
  function ends(sel = getSelection()) {
    if (!sel.rangeCount) return null;
    const [range] = sel.getComposedRanges({ shadowRoots: [...roots].filter((root) => root !== document) });
    const start = [range.startContainer, range.startOffset];
    const end = [range.endContainer, range.endOffset];
    return sel.direction === 'backward' ? { anchor: end, focus: start, start, end } : { anchor: start, focus: end, start, end };
  }
  const collapsed = ({ start, end }) => start[0] === end[0] && start[1] === end[1];
  let known = ''; // The ends that the page's selectionchange listeners have been told about.
  const ids = new WeakMap();
  let next_id = 0;
  const id = (node) => { if (!ids.has(node)) ids.set(node, ++next_id); return ids.get(node); };
  const key = (e) => (e ? [id(e.anchor[0]), e.anchor[1], id(e.focus[0]), e.focus[1]].join() : 'none');

  // The range that a selection's content is in: its own, grown over each unit it holds part of (#holds step 2).
  // The whole units strictly inside it are in it already.
  function held_range(e) {
    let { start, end } = e;
    const first = unit_of(start[0], e.anchor[0]);
    const last = unit_of(end[0], e.anchor[0]);
    // A unit in a shadow tree with slotted text in it: its edges, in the tree of the text.
    const lifted = (point, node) => {
      while (point[0].getRootNode() !== node.getRootNode() && point[0].getRootNode().host) {
        const { host } = point[0].getRootNode();
        point = point[1] === 0 ? before(host) : after(host);
      }
      return point;
    };
    const holds_part = (unit) => {
      if (unit.getRootNode() !== start[0].getRootNode() || unit.getRootNode() !== end[0].getRootNode()) return true;
      const from = compare(start, [unit, 0]) > 0 ? start : [unit, 0];
      const to = compare(end, [unit, unit.childNodes.length]) < 0 ? end : [unit, unit.childNodes.length];
      if (compare(from, to) >= 0) return false;
      const range = document.createRange();
      range.setStart(...from);
      range.setEnd(...to);
      // A rendered character, taken as one that isn't white space, or a replaced element.
      const content = range.cloneContents();
      return /\S/.test(content.textContent) || [...content.querySelectorAll('*')].some(is_replaced);
    };
    if (first) start = lifted(holds_part(first) ? before(first) : after(first), start[0]);
    if (last && last !== first) end = lifted(holds_part(last) ? after(last) : before(last), end[0]);
    if (last && last === first) end = lifted(after(last), end[0]);
    return { start, end };
  }

  function selected(e) {
    const skipped = all_elements().filter((el) => is_skipped(el, e.anchor[0]));
    return { ...held_range(e), skipped };
  }

  // Runs f with the native selection holding only the selected content, by taking the rest out of the box tree.
  // Leaving content out this way is what #holds asks of a copy: "as if the content left out weren't rendered".
  function with_selected(f, empty) {
    const e = ends();
    if (!e || collapsed(e)) return empty;
    unpaint(); // From the last selection.
    const sel = getSelection();
    let { start, end, skipped } = selected(e);
    const out = (point, edge) => {
      const el = [...ancestors(point[0])].filter((x) => skipped.includes(x)).at(-1);
      return el ? edge(el) : point;
    };
    start = out(start, after);
    end = out(end, before);
    if (compare(start, end) >= 0) return empty;
    const undo = hide(skipped);
    native_set.call(sel, ...start, ...end);
    try {
      return f({ start, end, skipped });
    } finally {
      undo();
      native_set.call(sel, ...e.anchor, ...e.focus);
      paint(e, gesture ? path_at(gesture.px, gesture.py) : []);
    }
  }
  function hide(elements) {
    const sheets = new Map();
    for (const el of elements) {
      const root = el.getRootNode();
      if (!sheets.has(root)) sheets.set(root, []);
      sheets.get(root).push(`${path(el)} { display: none !important; }`);
    }
    return adopt(sheets);
  }
  // A selector for one element that needs no change to the DOM.
  function path(el) {
    let selector = '';
    for (; el; el = el.parentElement) {
      const nth = [...el.parentNode.children].indexOf(el) + 1;
      selector = `${el.parentElement ? ' > ' : ':not(* > *)'}:nth-child(${nth})${selector}`;
    }
    return selector;
  }
  function adopt(sheets) {
    const added = [...sheets].map(([root, rules]) => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(rules.join('\n'));
      root.adoptedStyleSheets.push(sheet);
      return [root, sheet];
    });
    return () => added.forEach(([root, sheet]) => root.adoptedStyleSheets.splice(root.adoptedStyleSheets.indexOf(sheet), 1));
  }

  Selection.prototype.toString = function() {
    if (this !== getSelection()) return native_string.call(this);
    return with_selected(() => native_string.call(this), '');
  };

  // ------------------------------------------------------------------------------------------------------------------
  // Painting (#holds): skipped elements get user-select: none, which browsers leave out of the highlight, and the
  // parts of a unit outside the range get a custom highlight with the ::selection color.
  let unpaint = () => {};
  function paint(e, except = []) {
    unpaint();
    const sheets = new Map();
    const add = (root, rule) => sheets.set(root, [...sheets.get(root) ?? [], rule]);
    for (const el of all_elements()) {
      if (is_skipped(el, e?.anchor[0]) && !except.includes(el)) {
        add(el.getRootNode(), `${path(el)}, ${path(el)} * { user-select: none !important; -webkit-user-select: none !important; }`);
      }
    }
    CSS.highlights.delete('selection-model');
    if (e && !collapsed(e)) {
      const { start, end } = held_range(e);
      if (compare(start, e.start) < 0 || compare(end, e.end) > 0) {
        const first = document.createRange();
        first.setStart(...start);
        first.setEnd(...e.start);
        const last = document.createRange();
        last.setStart(...e.end);
        last.setEnd(...end);
        CSS.highlights.set('selection-model', new Highlight(first, last));
        add(document, `::highlight(selection-model) { color: ${getComputedStyle(document.body, '::selection').color}; }`);
      }
    }
    const undo = adopt(sheets);
    unpaint = () => { undo(); unpaint = () => {}; };
  }
  function update() {
    if (!gesture) paint(ends());
  }

  // ------------------------------------------------------------------------------------------------------------------
  // Copy, cut, and drag (#holds): both formats from the selected content.
  function data() {
    return with_selected(({ start, end, skipped }) => {
      const range = document.createRange();
      range.setStart(...start);
      range.setEnd(...end);
      skipped.forEach((el) => el.setAttribute('data-model-skipped', ''));
      const fragment = range.cloneContents();
      skipped.forEach((el) => el.removeAttribute('data-model-skipped'));
      fragment.querySelectorAll('[data-model-skipped]').forEach((el) => el.remove());
      const div = document.createElement('div');
      div.append(fragment);
      return { text: native_string.call(getSelection()), html: div.innerHTML };
    }, null);
  }
  for (const type of ['copy', 'cut']) {
    addEventListener(type, (event) => {
      if (event.defaultPrevented || is_text_control(event.target)) return;
      const content = data();
      if (!content) return;
      event.preventDefault();
      event.clipboardData.setData('text/plain', content.text);
      event.clipboardData.setData('text/html', content.html);
      if (type === 'cut' && in_host(ends().start[0])) delete_selection((range) => range.deleteContents());
    });
  }
  addEventListener('dragstart', (event) => {
    const content = data();
    if (!content) return;
    event.dataTransfer.setData('text/plain', content.text);
    event.dataTransfer.setData('text/html', content.html);
  }, { capture: true });

  // ------------------------------------------------------------------------------------------------------------------
  // The pointer (#atomic, #skip)
  let gesture = null; // The press going on: { x, y, path, clicks, shift, anchor }, and where the pointer is now.

  // The edge of an element nearer a point: by the half of its box, in the inline direction of the text it's in. For a
  // box on several lines, by the half of its total length (#issue-lines leaves this open).
  function nearer_edge(el, x, y) {
    let rects = [...el.getClientRects()];
    if (!rects.length) rects = [...el.children].flatMap((child) => [...child.getClientRects()]);
    const { direction, writingMode } = getComputedStyle(el.parentElement ?? el);
    const vertical = writingMode !== 'horizontal-tb';
    const total = rects.reduce((sum, r) => sum + (vertical ? r.height : r.width), 0);
    let along = 0;
    for (const r of rects) {
      const size = vertical ? r.height : r.width;
      const inside = vertical ? x >= r.left && x <= r.right : y >= r.top && y <= r.bottom;
      if (inside) {
        const offset = vertical ? y - r.top : x - r.left;
        along += Math.min(size, Math.max(0, direction === 'rtl' ? size - offset : offset));
        break;
      }
      along += size;
    }
    return along * 2 <= total ? before(el) : after(el);
  }
  function path_at(x, y) {
    let el = document.elementFromPoint(x, y);
    while (el?.shadowRoot?.elementFromPoint(x, y) && el.shadowRoot.elementFromPoint(x, y) !== el) {
      el = el.shadowRoot.elementFromPoint(x, y);
    }
    return el ? [...ancestors(el)] : [];
  }
  // The outermost unit or skipped element around a point, or null.
  function whole_at(elements, anchor) {
    return elements.filter((el) => (is_atomic(el) && !has_host_of(el, anchor)) || is_skipped(el, anchor)).at(-1) ?? null;
  }
  // Where an end that the browser put in an element goes, when the pointer isn't on that element.
  function out_of(point, elements, anchor) {
    const el = [...ancestors(point[0])].filter((x) => !elements.includes(x) &&
      ((is_atomic(x) && !has_host_of(x, anchor ?? point[0])) || (value_of(x) === 'skip' && !in_host(x) && (!anchor || !contains(x, anchor))))).at(-1);
    if (!el) return point;
    return nothing_between([el, 0], point) ? before(el) : after(el);
  }

  function fix(done = false) {
    const e = ends();
    if (!gesture || !e) return;
    const { x, y, clicks, shift, moved } = gesture;
    if (is_text_control(gesture.elements[0] ?? document.body)) return;
    const pressed_unit = unit_of(gesture.elements[0]);
    const elements = path_at(x, y);
    let { anchor, focus } = e;
    if (clicks === 1) {
      if (shift && gesture.anchor) anchor = gesture.anchor;
      else if (pressed_unit) anchor = nearer_edge(pressed_unit, gesture.px, gesture.py);
      else anchor = out_of(anchor, gesture.elements);
      if (!moved && !shift) {
        if (!done) return;
        if (!collapsed(e)) return;
        focus = anchor;
      } else {
        const whole = whole_at(elements, anchor[0]);
        focus = whole ? nearer_edge(whole, x, y) : out_of(focus, elements, anchor[0]);
      }
    } else if (clicks === 2) {
      const word = (unit, forward) => (forward ? after(unit) : before(unit));
      const pressed_skip = gesture.elements.find((el) => value_of(el) === 'skip' && !in_host(el));
      if (pressed_unit) {
        anchor = before(pressed_unit);
        focus = after(pressed_unit);
      } else {
        const forward = compare(anchor, focus) <= 0;
        // The boundaries at the edges of a unit that the word touches.
        const caret = document.caretPositionFromPoint(gesture.px, gesture.py);
        const at = [caret.offsetNode, caret.offset];
        const clip = (point) => {
          const wholes = all_elements().filter((el) => (is_atomic(el) && unit_of(el) === el) || (value_of(el) === 'skip' && !in_host(el)));
          for (const u of wholes) {
            if (u === pressed_skip || contains(u, pressed_skip)) {
              if (compare(point, [u, 0]) < 0) point = [u, 0];
              if (compare(point, [u, u.childNodes.length]) > 0) point = [u, u.childNodes.length];
              continue;
            }
            if (compare(at, before(u)) <= 0 && compare(point, before(u)) > 0) point = before(u);
            if (compare(at, after(u)) >= 0 && compare(point, after(u)) < 0) point = after(u);
          }
          return point;
        };
        anchor = clip(anchor);
        const unit = moved && unit_of(elements[0]);
        focus = unit ? word(unit, forward) : clip(focus);
      }
    } else {
      // The paragraph: the browser's own stops at user-select: none, which paint() uses. In a skipped element, the
      // part of the paragraph in the element.
      const block = gesture.elements.find((el) => !/^(inline|contents)/.test(getComputedStyle(el).display));
      anchor = [block, 0];
      focus = [block, block.childNodes.length];
      const pressed_skip = gesture.elements.find((el) => value_of(el) === 'skip' && !in_host(el));
      if (pressed_skip && !pressed_unit) {
        const first = [pressed_skip, 0];
        const last = [pressed_skip, pressed_skip.childNodes.length];
        if (compare(anchor, first) < 0) anchor = first;
        if (compare(focus, last) > 0) focus = last;
      }
    }
    if (key({ anchor, focus }) !== key(e)) native_set.call(getSelection(), ...anchor, ...focus);
    paint(ends(), path_at(gesture.px, gesture.py));
  }

  addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    const elements = event.composedPath().filter((x) => x.nodeType === Node.ELEMENT_NODE);
    const e = ends();
    const marked = e && elements.some((el) => is_skipped(el, e.anchor[0]));
    gesture = { px: event.clientX, py: event.clientY, x: event.clientX, y: event.clientY, elements, clicks: event.detail,
      shift: event.shiftKey, anchor: e?.anchor, moved: false };
    if (!event.shiftKey) {
      paint(e, elements);
      // A press on content that isn't selected starts a selection, and doesn't drag the old one.
      if (marked && !elements.some((el) => el.matches('a, button, input, select, textarea'))) getSelection().removeAllRanges();
    }
  }, { capture: true });
  addEventListener('mousemove', (event) => {
    if (!gesture || !event.buttons) return;
    Object.assign(gesture, { x: event.clientX, y: event.clientY, moved: true });
    setTimeout(fix);
  }, { capture: true });
  addEventListener('mouseup', () => {
    const last = gesture;
    setTimeout(() => {
      if (gesture !== last) return;
      fix(true);
      gesture = null;
      update();
    });
  }, { capture: true });
  addEventListener('dragend', () => { gesture = null; }, { capture: true });

  addEventListener('selectionchange', (event) => {
    const now = key(ends());
    if (now === known) return void event.stopImmediatePropagation(); // Only this model's reading of the selection.
    known = now;
    if (gesture) fix(); else update();
  }, { capture: true });

  // ------------------------------------------------------------------------------------------------------------------
  // The keyboard (#atomic, #atomic-editing, #skip)
  // The unit that comes next in a direction with nothing but `gap` before it, for a selection with this anchor.
  // Skipped elements aren't in the way: when extending, their text doesn't count.
  function next_unit(focus, forward, anchor, gap, skipped = []) {
    const between_text = (a, b) => {
      let text = '';
      for (const el of skipped) {
        if (el.getRootNode() !== a[0].getRootNode() || compare(before(el), a) < 0 || compare(after(el), b) > 0) continue;
        text += text_between(a, before(el));
        a = after(el);
      }
      return text + text_between(a, b);
    };
    const near_first = (list) => (forward ? list : list.reverse());
    return near_first(all_elements()).find((el) => {
      if (!is_atomic(el) || unit_of(el, anchor ?? focus[0]) !== el || skipped.some((s) => contains(s, el))) return false;
      if (el.getRootNode() !== focus[0].getRootNode()) return false;
      const near = forward ? before(el) : after(el);
      const far = forward ? after(el) : before(el);
      const order = compare(focus, near);
      const between = between_text(...(order <= 0 ? [focus, near] : [near, focus]));
      const past = forward ? compare(focus, far) >= 0 : compare(focus, far) <= 0;
      return !past && (order === 0 || (forward ? order < 0 : order > 0) || between === '') && gap.test(between);
    });
  }
  const { modify } = Selection.prototype;
  // Moves or extends the selection as a key does.
  function step(extend, forward, granularity) {
    const e = ends();
    if (!e) return;
    const anchor = extend ? e.anchor[0] : null;
    const set = (focus) => native_set.call(getSelection(), ...(extend ? e.anchor : focus), ...focus);
    const native = () => modify.call(getSelection(), extend ? 'extend' : 'move', forward ? 'forward' : 'backward', granularity);
    if (granularity === 'line') {
      unpaint();
      native();
      const { focus } = ends();
      const whole = whole_at([...ancestors(focus[0])], anchor ?? focus[0]);
      if (whole) {
        const range = document.createRange();
        range.setStart(...focus);
        const { x, y, height } = range.getBoundingClientRect();
        set(nearer_edge(whole, x, y + height / 2));
      }
      return update();
    }
    unpaint();
    // Extending goes past skipped elements as if they weren't rendered.
    const skipped = extend ? all_elements().filter((el) => is_skipped(el, anchor) && !skipped_around(parent_of(el), anchor)) : [];
    const undo = hide(skipped);
    try {
      const next = next_unit(e.focus, forward, anchor, granularity === 'word' ? /^\s*$/ : /^$/, skipped);
      if (next) return void set(forward ? after(next) : before(next));
      native();
      const now = ends();
      // The first edge between where the focus was and where the browser put it.
      const crossed = next_unit(e.focus, forward, anchor, /^[^]*$/, skipped);
      if (crossed) {
        const near = forward ? before(crossed) : after(crossed);
        if (forward ? compare(now.focus, near) > 0 : compare(now.focus, near) < 0) set(near);
      }
    } finally {
      undo();
      update();
    }
  }
  Selection.prototype.modify = function(alter, direction, granularity) {
    if (!['character', 'word', 'line'].includes(granularity)) return modify.call(this, alter, direction, granularity);
    step(alter === 'extend', direction === 'forward' || direction === 'right', granularity);
  };
  function move(event, forward, line = false) {
    const e = ends();
    if (!e) return;
    const extend = event.shiftKey;
    const editable = in_host(e.focus[0]);
    if (!extend && (!collapsed(e) || !editable)) return;
    event.preventDefault();
    step(extend, forward, line ? 'line' : event.ctrlKey || event.altKey ? 'word' : 'character');
  }
  function select_all() {
    const host = [...ancestors(document.activeElement)].filter(is_host).at(-1);
    const root = host ?? document.body;
    native_set.call(getSelection(), root, 0, root, root.childNodes.length);
    update();
  }
  addEventListener('keydown', (event) => {
    if (event.target.matches?.('input, textarea, select')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') return move(event, event.key === 'ArrowRight');
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') return move(event, event.key === 'ArrowDown', true);
    if (event.key === 'a' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      return select_all();
    }
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;
    const e = ends();
    if (!e || !collapsed(e) || !in_host(e.focus[0])) return;
    const unit = next_unit(e.focus, event.key === 'Delete', null, /^$/);
    if (!unit) return;
    event.preventDefault();
    native_set.call(getSelection(), ...before(unit), ...after(unit));
    document.execCommand('delete');
  }, { capture: true });
  // Deletes the selection, with the whole of each unit that its range holds part of.
  function delete_selection(remove = () => exec.call(document, 'delete')) {
    const { start, end } = held_range(ends());
    native_set.call(getSelection(), ...start, ...end);
    remove(getSelection().getRangeAt(0));
  }
  // Deleting or typing over a selection deletes whole units, and text typed beside a unit goes outside it.
  addEventListener('beforeinput', (event) => {
    let e = ends();
    if (!e || !in_host(e.focus[0])) return;
    if (!collapsed(e) && /^(delete|insertText)/.test(event.inputType)) {
      event.preventDefault();
      delete_selection();
      if (event.inputType !== 'insertText') return;
      e = ends();
    }
    if (event.inputType !== 'insertText') return;
    const unit = next_unit(e.focus, true, null, /^$/) ?? next_unit(e.focus, false, null, /^$/);
    if (!unit) {
      if (event.defaultPrevented) exec.call(document, 'insertText', false, event.data);
      return;
    }
    event.preventDefault();
    const point = nothing_between(e.focus, before(unit)) ? before(unit) : after(unit);
    const text = document.createTextNode(event.data);
    const range = document.createRange();
    range.setStart(...point);
    range.insertNode(text);
    getSelection().collapse(text, text.length);
  }, { capture: true });
  const exec = document.execCommand;
  document.execCommand = function(command, ...rest) {
    if (String(command).toLowerCase() !== 'selectall') return exec.call(this, command, ...rest);
    select_all();
    return true;
  };

  rewrite();
  observe(document);
  update();
})();
