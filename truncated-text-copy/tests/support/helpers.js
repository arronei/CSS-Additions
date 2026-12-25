// Shared by the truncated-text-copy tests. Each assertion message says what the spec expects and which section says
// so: "<what>: <expectation> (#<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/.
//
// The ellipsis isn't a node and has no API, so the tests find it from layout, as a page would: markers(el) measures
// the characters of a truncated element and the width of its marker ("…", or a text-overflow string) in its font, and
// returns where each truncation marker is drawn, its truncation point, and its hidden run. Fixtures use monospace text
// in boxes N.5ch wide, so the cut point never depends on rounding.
//
// What script can observe of the feature is a selection that a person's gesture made: where its endpoints are, its
// text, what plain copy puts on the clipboard, and the copy event. A subtest that asserts that something is unchanged
// first proves, in the same subtest, that a drag onto the ellipsis ends at the truncation point
// (assert_marker_selectable()), which fails in a browser without the feature: there, a drag that ends over the right
// part of the ellipsis ends inside the hidden run. The script-only subtests that pass without the feature are the
// deliberate no-regression guards listed in baseline-passes.json.
'use strict';

const SENTINEL = 'clipboard before the test';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html, parent = document.body) {
  const container = document.createElement('div');
  container.innerHTML = html;
  parent.prepend(container);
  t.add_cleanup(() => {
    container.remove();
    getSelection().removeAllRanges();
  });
  return (id) => container.querySelector(`#${id}`);
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  return el ? `<${el.localName}${el.id ? ` id="${el.id}"` : ''}>` : 'nothing';
}

// Names a boundary point in a message: the text before and after it.
function describe_point(node, offset) {
  if (!node) return 'nothing';
  if (node.nodeType !== Node.TEXT_NODE) return `${describe(node)} @${offset}`;
  return JSON.stringify(`${node.data.slice(Math.max(0, offset - 6), offset)}|${node.data.slice(offset, offset + 6)}`);
}

const same_point = (n1, o1, n2, o2) => n1 === n2 && o1 === o2;

// -1, 0 or 1 as (n1, o1) is before, at or after (n2, o2).
function compare_points(n1, o1, n2, o2) {
  const range = document.createRange();
  range.setStart(n2, o2);
  return range.comparePoint(n1, o1);
}

// The marker el draws: "…" for text-overflow: ellipsis and line-clamp, or the <string> of text-overflow: "<string>"
// (#other-markers), read from the computed style.
function marker_string(el) {
  const style = getComputedStyle(el);
  if ([style.webkitLineClamp, style.lineClamp].some((value) => value && value !== 'none')) return '\u2026';
  const string = /^"((?:[^"\\]|\\.)*)"$/.exec(style.textOverflow);
  return string ? string[1].replace(/\\(.)/g, '$1') : '\u2026';
}

// The width of the marker string (by default the one el draws) in el's font.
function ellipsis_width(el, string = marker_string(el)) {
  const probe = document.createElement('span');
  probe.style.cssText = `position: absolute; white-space: pre; font: ${getComputedStyle(el).font}`;
  probe.textContent = string;
  document.body.append(probe);
  const width = probe.getBoundingClientRect().width;
  probe.remove();
  return width;
}

// Every laid-out character of el, in document order: { node, offset, rect }. Characters with no box (collapsed white
// space, display: none) and preserved line feeds are left out.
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

// The truncation markers el draws, found from layout, in document order. Each is
//   { side: 'end' | 'start', point: [node, offset] (its truncation point), rect (where the marker is drawn),
//     run: [[node, offset], [node, offset]] (its hidden run), visible: the visible text of its line }.
// Handles text-overflow: ellipsis on each line (a marker at the end or, for a line whose overflow is on its start
// side, at the start), and line-clamp (one marker at the end of the last line shown, whose run ends at the end of the
// box). The marker is "…", or the <string> of text-overflow (marker_string()). side, point, and run are in document
// order, by the rules of #mixed-direction, which hold for every line; visible is in document order too. A clamped box is
// expected to be in a left-to-right paragraph.
function markers(el, string = marker_string(el)) {
  const style = getComputedStyle(el);
  const box = el.getBoundingClientRect();
  const left = box.left + el.clientLeft + parseFloat(style.paddingLeft);
  const right = box.left + el.clientLeft + el.clientWidth - parseFloat(style.paddingRight);
  const bottom = box.top + el.clientTop + el.clientHeight - parseFloat(style.paddingBottom);
  const width = ellipsis_width(el, string);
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
      side: 'end', point: before(first_hidden), run: [before(first_hidden), [el, el.childNodes.length]],
      rect: new DOMRect(edge, chars[0].rect.top, width, chars[0].rect.height), visible: text(visible),
    });
    return found;
  }
  for (const { chars } of lines) {
    const top = chars[0].rect.top;
    const height = chars[0].rect.height;
    // The side the line overflows on is the side its text runs past more; a fraction of a pixel on the other side is
    // rounding.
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
      side: at_start ? 'start' : 'end', point,
      run: at_start ? [before(chars[0]), point] : [point, after(chars[chars.length - 1])],
      rect: new DOMRect(edge, top, width, height), visible: text(visible),
    });
  }
  return found;
}

// The one marker el draws, or the index-th. Fails the subtest when there isn't one.
function marker(el, index = 0) {
  const found = markers(el);
  assert_greater_than(found.length, index, `precondition: ${describe(el)} should draw a truncation marker (#terms)`);
  return found[index];
}

// A point over the marker, at a fraction of its width from its left edge, halfway down.
const on_marker = (m, fraction) => ({ x: m.rect.left + m.rect.width * fraction, y: m.rect.top + m.rect.height / 2 });
// A point over a character's box, at a fraction of its width.
function on_character(node, offset, fraction = 0.25) {
  const range = document.createRange();
  range.setStart(node, offset);
  range.setEnd(node, offset + 1);
  const rect = range.getClientRects()[0];
  return { x: rect.left + rect.width * fraction, y: rect.top + rect.height / 2 };
}

const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

// A person's drag from one point to another, with real mouse input. The selection is cleared first: a press inside a
// selection would start dragging the selected text instead of making a new selection.
async function drag(from, to) {
  getSelection().removeAllRanges();
  await new test_driver.Actions()
    .pointerMove(Math.round(from.x), Math.round(from.y))
    .pointerDown()
    .pointerMove(Math.round((from.x + to.x) / 2), Math.round((from.y + to.y) / 2))
    .pointerMove(Math.round(to.x), Math.round(to.y))
    .pointerUp()
    .send();
  await frame();
}

// A person's double (count 2) or triple (3) click at a point.
async function click_times(at, count) {
  getSelection().removeAllRanges();
  let actions = new test_driver.Actions().pointerMove(Math.round(at.x), Math.round(at.y));
  for (let i = 0; i < count; i++) actions = actions.pointerDown().pointerUp();
  await actions.send();
  await frame();
}

// A person pressing on a point of the selection and dragging it away, with real mouse input: a drag and drop of the
// selected text. Returns the text/plain data of the dragstart event's dataTransfer, which is what the drag carries,
// or null if no dragstart fired. The drag is canceled in dragstart, so nothing is dropped.
async function drag_selection(from) {
  let data = null;
  const start = (event) => {
    data = event.dataTransfer.getData('text/plain');
    event.preventDefault();
  };
  document.addEventListener('dragstart', start, { once: true });
  const [x, y] = [Math.round(from.x), Math.round(from.y)];
  await new test_driver.Actions()
    .pointerMove(x, y).pointerDown()
    .pointerMove(x + 10, y + 5).pointerMove(x + 40, y + 30).pointerMove(x + 60, y + 60)
    .pointerUp()
    .send();
  document.removeEventListener('dragstart', start);
  await frame();
  return data;
}

// A person pressing Shift and a key, `times` times, with real key input. Calls each(i) after each press.
async function shift_key(key, times, each = () => {}) {
  for (let i = 0; i < times; i++) {
    await new test_driver.Actions().keyDown('\uE008').keyDown(key).keyUp(key).keyUp('\uE008').send();
    await frame();
    each(i);
  }
}
const RIGHT = '\uE014';
const LEFT = '\uE012';

// The selection's endpoints and text.
function selection_state() {
  const s = getSelection();
  return {
    anchor: [s.anchorNode, s.anchorOffset], focus: [s.focusNode, s.focusOffset], text: s.toString(),
    rangeCount: s.rangeCount,
  };
}

function assert_point(actual, expected, message) {
  assert_true(same_point(...actual, ...expected),
    `${message}: expected ${describe_point(...expected)} but got ${describe_point(...actual)}`);
}

// Positive precondition: a drag from the first visible character of el onto the right part of its marker ends at the
// marker's truncation point (#endpoint). Without the feature, that drag ends inside the hidden run.
async function assert_marker_selectable(el, index = 0) {
  const m = marker(el, index);
  assert_equals(m.side, 'end', 'precondition: the marker used to prove the feature is at the end of its line');
  const chars = characters(el).filter((c) => Math.abs(c.rect.top - m.rect.top) < c.rect.height / 2);
  await drag(on_character(chars[0].node, chars[0].offset, 0.1), on_marker(m, 0.8));
  assert_point(selection_state().focus, m.point,
    `precondition: a drag that ends on the right part of the ellipsis of ${describe(el)} should end at the ` +
    'truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint)');
  return m;
}

// Plain copy, as the user agent's copy command: execCommand('copy'), which needs the clipboard permissions and, for
// reading the result, a secure context. With bless, a click on testdriver's button gives the user activation first,
// with the selection removed for a moment, and the selection is put back after it; after a person's drag or click, which is itself a user activation, pass
// { bless: false }, so the selection the gesture made is copied as it is. Returns { ok, events, text }, where events
// records each copy event.
async function plain_copy(t, { bless = true, handler = null } = {}) {
  await test_driver.set_permission({ name: 'clipboard-read' }, 'granted');
  await test_driver.set_permission({ name: 'clipboard-write' }, 'granted');
  await navigator.clipboard.writeText(SENTINEL);
  const events = [];
  const record = (event) => {
    events.push({
      event, isTrusted: event.isTrusted, constructor: event.constructor, own: Object.getOwnPropertyNames(event),
      types: [...(event.clipboardData?.types ?? [])], selection: getSelection().toString(),
    });
    if (handler) handler(event);
  };
  document.addEventListener('copy', record);
  t.add_cleanup(() => document.removeEventListener('copy', record));
  if (bless) {
    const s = getSelection();
    const saved = s.rangeCount ? [s.anchorNode, s.anchorOffset, s.focusNode, s.focusOffset] : null;
    // Without a selection for a moment, so that nothing shown beside a selection covers testdriver's button.
    s.removeAllRanges();
    await new Promise((resolve) => setTimeout(resolve, 300));
    await test_driver.bless('copy the selection');
    if (saved) s.setBaseAndExtent(...saved);
  }
  const ok = document.execCommand('copy');
  document.removeEventListener('copy', record);
  return { ok, events, text: await navigator.clipboard.readText() };
}

// The layout and DOM of el, to compare before and after selecting.
function snapshot(el) {
  const rect = el.getBoundingClientRect();
  return JSON.stringify({
    html: el.innerHTML, rect: [rect.x, rect.y, rect.width, rect.height],
    scroll: [el.scrollLeft, el.scrollTop, scrollX, scrollY], size: [el.scrollWidth, el.scrollHeight],
    style: ['textOverflow', 'overflowX', 'whiteSpace', 'webkitLineClamp'].map((p) => getComputedStyle(el)[p]),
    markers: markers(el).map((m) => [m.side, m.visible, describe_point(...m.point), m.rect.x, m.rect.y]),
  });
}

// Whether the ellipsis is one selectable position here, for the manual page and the native demo, which have no gesture
// to go by: at a point on the right part of an ellipsis, caretPositionFromPoint() gives the truncation point, because
// the marker occupies one position (#selecting). This is derived from the spec, as
// truncated-text-copy-hit-testing.tentative.html says; without a selectable ellipsis, the point maps to the hidden
// character under it. It gates only the cases that need a selectable ellipsis: it doesn't detect the feature, and a
// browser can have Copy with hidden text without it. The probe is fixed at the top left of the viewport for an
// instant, and removed.
function ellipsis_is_one_position() {
  if (typeof document.caretPositionFromPoint !== 'function') return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'position: fixed; left: 0; top: 0; margin: 0; padding: 0; width: 10.5ch; font: 16px/20px monospace; ' +
    'white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; z-index: 2147483647';
  probe.textContent = 'abcdefghijklmnopqrstuvwxyz';
  document.documentElement.append(probe);
  try {
    const [m] = markers(probe);
    if (!m) return false;
    const { x, y } = on_marker(m, 0.8);
    const position = document.caretPositionFromPoint(x, y);
    return !!position && position.offsetNode === m.point[0] && position.offset === m.point[1];
  } finally {
    probe.remove();
  }
}
