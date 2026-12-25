// Reference model of the script-visible behavior of Copying Truncated Text. NOT A POLYFILL, and no test or page loads
// it: the proposal's polyfill is ../../polyfill/truncated-text-copy.js.
//
// It exists to check the tests themselves (the mutation check in REQUIREMENTS.md): put in place of the polyfill for a
// `node tools/run-tests.mjs --polyfill truncated-text-copy` run (copy it over polyfill/truncated-text-copy.js, then
// restore that file and check it with cmp), it should pass every subtest except the highlight reftests, which it
// doesn't model; a broken copy of it (a mutant) should fail at least one subtest. It models only what the tests can
// observe of a person's selection, per the spec (https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/):
//   - hit testing: document.caretPositionFromPoint() at a point on a marker gives its truncation point (#selecting);
//   - after a person's drag or key press, an endpoint inside a hidden run moves to the truncation point (#endpoint);
//   - a double click on a marker selects it alone, at its truncation point (#attached);
//   - Shift+Right at an end marker's truncation point steps over the marker to the end of its hidden run, and
//     Shift+Left from the end of the run steps back to the truncation point, in one key press (#selecting), and the
//     box isn't scrolled to show hidden text (#endpoint);
//   - selections made by script are left as they are (#endpoint, #script).
// It doesn't model the highlight, the marker flag, the copy commands, or start markers for the keyboard. Markers are
// found from layout as tests/support/helpers.js finds them; its functions are copied here so it stands alone.
(() => {
  'use strict';

  function compare_points(n1, o1, n2, o2) {
    const range = document.createRange();
    range.setStart(n2, o2);
    return range.comparePoint(n1, o1);
  }

  function marker_string(el) {
    const style = getComputedStyle(el);
    if ([style.webkitLineClamp, style.lineClamp].some((value) => value && value !== 'none')) return '\u2026';
    const string = /^"((?:[^"\\]|\\.)*)"$/.exec(style.textOverflow);
    return string ? string[1].replace(/\\(.)/g, '$1') : '\u2026';
  }

  function ellipsis_width(el, string) {
    const probe = document.createElement('span');
    probe.style.cssText = `position: absolute; white-space: pre; font: ${getComputedStyle(el).font}`;
    probe.textContent = string;
    (document.body || document.documentElement).append(probe);
    const width = probe.getBoundingClientRect().width;
    probe.remove();
    return width;
  }

  function characters(el) {
    const chars = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node; (node = walker.nextNode());) {
      for (let i = 0; i < node.length; i++) {
        if (node.data[i] === '\n') continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (rect && rect.width > 0) chars.push({ node, offset: i, rect });
      }
    }
    return chars;
  }

  // As markers() in helpers.js: { side, point, run, rect, visible } for each marker el draws.
  function markers(el) {
    const style = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    const left = box.left + el.clientLeft + parseFloat(style.paddingLeft);
    const right = box.left + el.clientLeft + el.clientWidth - parseFloat(style.paddingRight);
    const bottom = box.top + el.clientTop + el.clientHeight - parseFloat(style.paddingBottom);
    const width = ellipsis_width(el, marker_string(el));
    const clamped = [style.webkitLineClamp, style.lineClamp].some((value) => value && value !== 'none');
    const lines = [];
    for (const char of characters(el)) {
      const line = lines.find((l) => Math.abs(l.top - char.rect.top) < char.rect.height / 2);
      if (line) line.chars.push(char);
      else lines.push({ top: char.rect.top, chars: [char] });
    }
    lines.sort((a, b) => a.top - b.top);
    const after = (char) => [char.node, char.offset + 1];
    const before = (char) => [char.node, char.offset];
    const text = (chars) => chars.map((c) => c.node.data[c.offset]).join('');
    const found = [];
    if (clamped) {
      const shown = lines.filter((l) => l.chars.every((c) => c.rect.bottom <= bottom + 0.5));
      if (shown.length === lines.length || !shown.length) return found;
      const chars = shown[shown.length - 1].chars;
      const visible = chars.filter((c) => c.rect.right + width <= right + 0.05);
      const first_hidden = chars.find((c) => !visible.includes(c)) ?? lines[shown.length].chars[0];
      const edge = visible.length ? Math.max(...visible.map((c) => c.rect.right)) : left;
      found.push({
        el, side: 'end', point: before(first_hidden), run: [before(first_hidden), [el, el.childNodes.length]],
        rect: new DOMRect(edge, chars[0].rect.top, width, chars[0].rect.height), visible: text(visible),
      });
      return found;
    }
    for (const { chars } of lines) {
      const top = chars[0].rect.top;
      const height = chars[0].rect.height;
      const past_right = Math.max(...chars.map((c) => c.rect.right)) - right;
      const past_left = left - Math.min(...chars.map((c) => c.rect.left));
      const overflows_right = past_right > 0.05 && past_right >= past_left;
      if (!overflows_right && past_left <= 0.05) continue;
      const is_visible = (c) => overflows_right ? c.rect.right + width <= right + 0.05 : c.rect.left - width >= left - 0.05;
      const visible = chars.filter(is_visible);
      const hidden = chars.filter((c) => !is_visible(c));
      // Where the marker is drawn: past the visible text, on the side the line overflows on.
      let edge;
      if (overflows_right) edge = visible.length ? Math.max(...visible.map((c) => c.rect.right)) : left;
      else edge = (visible.length ? Math.min(...visible.map((c) => c.rect.left)) : right) - width;
      // Which side it is on in the text: at the start only if all the hidden text comes before all the visible text.
      const last_hidden = hidden[hidden.length - 1];
      const at_start = visible.length > 0 && chars.indexOf(last_hidden) < chars.indexOf(visible[0]);
      const point = at_start ? after(last_hidden) : before(hidden[0]);
      found.push({
        el, shown: visible, side: at_start ? 'start' : 'end', point,
        run: at_start ? [before(chars[0]), point] : [point, after(chars[chars.length - 1])],
        rect: new DOMRect(edge, top, width, height), visible: text(visible),
      });
    }
    return found;
  }

  const truncated = () => [...document.querySelectorAll('*')].filter((el) => {
    const s = getComputedStyle(el);
    return (s.textOverflow !== 'clip' && s.overflowX !== 'visible') || [s.webkitLineClamp, s.lineClamp].some((v) => v && v !== 'none');
  });
  const all = () => truncated().flatMap((el) => markers(el));
  const same = (a, b) => compare_points(...a, ...b) === 0;
  // Whether (node, offset) is strictly inside m's hidden run, away from its truncation point.
  function inside(m, node, offset) {
    const [[sn, so], [en, eo]] = m.run;
    // A run on a line of mixed direction can contain visible text, where an endpoint stays (#mixed-direction).
    if (m.shown?.some((c) => c.node === node && (offset === c.offset || offset === c.offset + 1))) return false;
    if (m.side === 'end') return compare_points(node, offset, ...m.point) > 0 && compare_points(node, offset, en, eo) < 0;
    return compare_points(node, offset, sn, so) > 0 && compare_points(node, offset, ...m.point) < 0;
  }
  const over = (x, y) => all().find((m) => x >= m.rect.left - 0.5 && x <= m.rect.right + 0.5 && y >= m.rect.top && y <= m.rect.bottom);
  const unscroll = (m) => { m.el.scrollLeft = 0; m.el.scrollTop = 0; };

  const original = Document.prototype.caretPositionFromPoint;
  Document.prototype.caretPositionFromPoint = function (x, y, ...rest) {
    const m = over(x, y);
    if (m) return { offsetNode: m.point[0], offset: m.point[1], getClientRect: () => m.rect };
    return original.call(this, x, y, ...rest);
  };

  // A person's gesture: from a press of the mouse or a key until shortly after its release. Selections made at other
  // times are script's, and are left alone.
  let gesture = false;
  let timer;
  let pressed = false;
  const start = () => { gesture = true; clearTimeout(timer); };
  const end = () => { clearTimeout(timer); timer = setTimeout(() => { gesture = false; }, 300); };
  // The markers that the pointer was pressed and released on. On a line of mixed direction, the position the browser
  // gives for a point on the marker can be next to visible text, so inside() can't tell that it came from the marker.
  let pressed_on;
  addEventListener('mousedown', (e) => { pressed = true; pressed_on = over(e.clientX, e.clientY); start(); }, true);
  addEventListener('mouseup', (e) => {
    pressed = false;
    end();
    const released_on = over(e.clientX, e.clientY);
    const from = pressed_on;
    setTimeout(() => {
      const s = getSelection();
      if (s.rangeCount && (from || released_on) && from !== released_on && e.detail < 2) {
        const anchor = from?.point ?? [s.anchorNode, s.anchorOffset];
        s.setBaseAndExtent(...anchor, ...(released_on?.point ?? [s.focusNode, s.focusOffset]));
        for (const m of [from, released_on]) if (m) unscroll(m);
      }
      snap();
    });
  }, true);
  addEventListener('keydown', (e) => {
    start();
    if (!e.shiftKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    const s = getSelection();
    if (!s.rangeCount) return;
    const focus = [s.focusNode, s.focusOffset];
    const ends = all().filter((m) => m.side === 'end');
    // Over the marker in one press: from the truncation point to the end of its run, or back.
    const m = e.key === 'ArrowRight' ? ends.find((m) => same(focus, m.point)) : ends.find((m) => same(focus, m.run[1]));
    if (!m) return;
    e.preventDefault();
    s.extend(...(e.key === 'ArrowRight' ? m.run[1] : m.point));
    unscroll(m);
  }, true);
  addEventListener('keyup', end, true);
  addEventListener('dblclick', (e) => {
    const m = over(e.clientX, e.clientY);
    if (m) getSelection().collapse(...m.point);
  }, true);
  document.addEventListener('selectionchange', () => { if (!pressed) snap(); });
  function snap() {
    if (!gesture) return;
    const s = getSelection();
    if (!s.rangeCount) return;
    let [an, ao, fn, fo] = [s.anchorNode, s.anchorOffset, s.focusNode, s.focusOffset];
    let changed = false;
    for (const m of all()) {
      if (inside(m, an, ao)) { [an, ao] = m.point; changed = true; unscroll(m); }
      if (inside(m, fn, fo)) { [fn, fo] = m.point; changed = true; unscroll(m); }
    }
    if (changed) s.setBaseAndExtent(an, ao, fn, fo);
  }
})();
