// The lines that the truncated-text-copy-mixed-direction tests share: text that mixes left-to-right and right-to-left
// pieces, and where its ellipsis cuts it. Load after helpers.js.
//
// The expected values are written out for each line, in offsets into the line's text, rather than computed as markers()
// computes them, so the tests don't depend on the rule they check being coded twice. The page only measures widths:
// mixed_line() makes the box exactly wide enough for the character `last` and the ellipsis, so the cut doesn't depend on
// the font that draws the Hebrew letters, then checks from the characters' boxes that the characters on the
// ellipsis's side of the cut are the ones the line says are hidden.
'use strict';

const HEB1 = '\u05D0\u05D1\u05D2\u05D3\u05D4'; // Five letters each; the first letter of a word is drawn at its right.
const HEB2 = '\u05D5\u05D6\u05D7\u05D8\u05D9';
const HEB3 = '\u05DB\u05DC\u05DE\u05E0\u05E1';
const is_rtl = (char) => /[\u0590-\u05FF]/.test(char);

// Whether an offset is in one of the [start, end) ranges.
const in_ranges = (...ranges) => (i) => ranges.some(([start, end]) => i >= start && i < end);

// Each line:
//   name     used in subtest names
//   text     the text of the line; html is its markup when it isn't just the text
//   dir      the direction of the paragraph (default ltr)
//   last     the offset of the visible character that the ellipsis touches
//   visible  whether the character at an offset is visible
//   point    the offset of the truncation point
//   why      why it is there, for messages
//   plain    what plain copy of a drag from the start of the line onto the ellipsis copies; left out where the drag
//            can't start before the line's first character, because that one is hidden
// On the last line of a clamped box, a browser may make room for the ellipsis by breaking the line again, so that the
// characters that don't fit are laid out on the next line, which is hidden (CSS Overflow 4, block-ellipsis). They are
// hidden all the same (#mixed-direction), but others are left on the line, so mixed_line() then replaces `visible`,
// `point`, `why`, and `plain` with the values for that layout.
const MIXED_LINES = [
  {
    // Shows "ab [HEB1] cde…". HEB2 is hidden whole.
    id: 'hidden-whole',
    name: 'a left-to-right line cut in left-to-right text, with one right-to-left word visible and another hidden whole',
    text: `ab ${HEB1} cdefgh ${HEB2} ij`, last: 11, visible: in_ranges([0, 12]), point: 12,
    why: 'before "f", the first hidden character: the word that is hidden whole isn\'t the one that is cut',
    plain: `ab ${HEB1} cde`,
  },
  {
    // Shows "ab [HEB1] cd…". HEB2 and HEB3 are hidden whole.
    id: 'several-hidden-whole',
    name: 'a left-to-right line with three right-to-left words, two of them hidden whole',
    text: `ab ${HEB1} cdef ${HEB2} gh ${HEB3} ij`, last: 10, visible: in_ranges([0, 11]), point: 11,
    why: 'before "e", the first hidden character',
    plain: `ab ${HEB1} cd`,
  },
  {
    // The same, with each word in its own element.
    id: 'elements',
    name: 'a left-to-right line whose right-to-left words are in elements of their own, one of them hidden whole',
    text: `ab ${HEB1} cdefgh ${HEB2} ij`, html: `ab <b>${HEB1}</b> cdefgh <i>${HEB2}</i> ij`,
    last: 11, visible: in_ranges([0, 12]), point: 12,
    why: 'before "f", the first hidden character',
    plain: `ab ${HEB1} cde`,
  },
  {
    // Shows "ab [HEB1] cd [the last three letters of HEB2]…": the word's first letters are at its right.
    id: 'cut-rtl',
    name: 'a left-to-right line cut in the second of three right-to-left words, with the third hidden whole',
    text: `ab ${HEB1} cd ${HEB2} ef ${HEB3} gh`, last: 14, visible: in_ranges([0, 12], [14, 17]), point: 12,
    why: 'before the first letter of the word it cuts, which is hidden, although the word\'s last letters are visible',
    plain: `ab ${HEB1} cd `,
  },
  {
    // Drawn as "ab [HEB2] 123 [HEB1] cd", because the number joins the right-to-left text around it.
    id: 'earlier-hidden-whole',
    name: 'a left-to-right line with two right-to-left words around a number, where the first word is hidden whole and the second is visible',
    text: `ab ${HEB1} 123 ${HEB2} cd`, last: 8, visible: in_ranges([0, 3], [8, 18]), point: 3,
    why: 'before the word that is hidden whole, which comes first in the document, although the ellipsis is drawn after the number',
    plain: 'ab ',
  },
  {
    // The marker is at the left. HEB1 is at the right, then "abc", then the first letters of HEB2.
    id: 'rtl-hidden-whole',
    name: 'a right-to-left line cut in right-to-left text, with one left-to-right word visible and another hidden whole',
    dir: 'rtl', text: `${HEB1} abc ${HEB2} defghi ${HEB3}`, last: 12, visible: in_ranges([0, 13]), point: 13,
    why: 'before the first hidden letter: the left-to-right word that is hidden whole isn\'t the one that is cut',
    plain: `${HEB1} abc ${HEB2.slice(0, 3)}`,
  },
  {
    // Shows "…defgh [HEB1]", read from the right.
    id: 'rtl-cut-ltr',
    name: 'a right-to-left line cut in a left-to-right word, with right-to-left text hidden after it',
    dir: 'rtl', text: `${HEB1} abcdefgh ${HEB2}`, last: 9, visible: in_ranges([0, 6], [9, 14]), point: 6,
    why: 'before "a", the first hidden character, although "defgh" is visible',
    plain: `${HEB1} `,
  },
  {
    id: 'rtl-only',
    name: 'a right-to-left line of right-to-left text',
    dir: 'rtl', text: `${HEB1} ${HEB2} ${HEB3}`, last: 8, visible: in_ranges([0, 9]), point: 9,
    why: 'before the first hidden letter: the ellipsis is at the left, which is the end of the text',
    plain: `${HEB1} ${HEB2.slice(0, 3)}`,
  },
  {
    // All the hidden text comes before all the visible text, so the marker is at the start.
    id: 'all-rtl-in-ltr',
    name: 'a left-to-right line of right-to-left text, whose beginning is hidden',
    text: `${HEB1} ${HEB2} ${HEB3}`, last: 8, visible: in_ranges([8, 17]), point: 8,
    why: 'after the last hidden letter, because all the hidden text comes before all the visible text',
  },
  {
    // Drawn as "[HEB2] 123 [HEB1] cd": the line's first word is hidden, but so is "cd" at its end.
    id: 'first-and-last-hidden',
    name: 'a left-to-right line that hides both its first word, which is right-to-left, and its last',
    text: `${HEB1} 123 ${HEB2} cd`, last: 5, visible: in_ranges([5, 15]), point: 0,
    why: 'before the first hidden letter: hidden text comes both before and after the visible text, so the marker is at the end',
  },
  {
    // The last line shown of a clamped box is right-to-left text in a left-to-right box. Its beginning is hidden, and so
    // is the next line.
    id: 'clamp-all-rtl',
    name: 'a left-to-right clamped box whose last line is right-to-left text',
    clamp: true, text: `first\n${HEB1} ${HEB2}\nthird line`, line: [6, 17], last: 9, visible: in_ranges([9, 17]), point: 6,
    why: 'before the first hidden letter: the later lines are hidden too, so the marker is at the end',
  },
  {
    // The last line shown of a clamped box, cut in a right-to-left word; the third line is hidden.
    id: 'clamp',
    name: 'a clamped box whose last line is cut in a right-to-left word',
    clamp: true, text: `first line\nab ${HEB1} cd ${HEB2}\nthird line`, line: [11, 28], last: 25,
    visible: in_ranges([11, 23], [25, 28]), point: 23,
    why: 'before the first hidden letter of the word it cuts',
    plain: `first line\nab ${HEB1} cd `,
  },
];

// The offset in the text of el of (node, offset).
function offset_in(el, node, offset) {
  const range = document.createRange();
  range.setStart(el, 0);
  range.setEnd(node, offset);
  return range.toString().length;
}

// The boundary point at an offset in the text of el: at a node boundary, the start of the later node.
function point_at(el, offset) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (offset < node.length) return [node, offset];
    offset -= node.length;
  }
  throw new Error('offset past the end');
}

// The box of the character at an offset in the text of el.
function box_of(el, offset) {
  const [node, i] = point_at(el, offset);
  const range = document.createRange();
  range.setStart(node, i);
  range.setEnd(node, i + 1);
  return range.getClientRects()[0];
}

// Makes el, which holds the line c, exactly wide enough for the character `last` and the ellipsis. One pixel is left
// over, less than any character's width, so the next character doesn't fit.
function fit_line(el, c) {
  const line = el.getBoundingClientRect();
  const last = box_of(el, c.last);
  const start = c.dir === 'rtl' ? line.right - last.right : last.left - line.left;
  el.style.width = `${start + last.width + ellipsis_width(el) + 1}px`;
}

// The offset of the first character of the clamped line c that is laid out below the line, or -1 if all of it is on the line.
function first_moved(el, c) {
  const [from, to] = c.line;
  const first = box_of(el, from);
  const below = (i) => box_of(el, i).top > first.top + first.height / 2;
  for (let i = from; i < to; i++) {
    if (!below(i)) continue;
    for (let j = i; j < to; j++) {
      assert_true(below(j), `precondition: character ${j - from + 1} of the line comes after one that moved to the next line, so it moved too`);
    }
    return i;
  }
  return -1;
}

// Adds the line to the page, in a box that cuts it after the character `last`. Returns the element, and its marker:
// { rect, point, on_right }, as on_marker() takes it.
function mixed_line(t, c) {
  const $ = fixture(t, `<div class="${c.clamp ? 'clamp' : 't'}" id="line" dir="${c.dir ?? 'ltr'}">${c.html ?? c.text}</div>`);
  const el = $('line');
  const on_right = c.dir !== 'rtl';
  const [from, to] = c.line ?? [0, c.text.length];
  fit_line(el, c);
  const moved = c.clamp ? first_moved(el, c) : -1;
  if (moved !== -1) {
    c.visible = in_ranges([from, moved]);
    c.point = moved;
    c.why = 'before the first character that moved to the next line to make room for the ellipsis';
    if (c.plain !== undefined) c.plain = c.text.slice(0, moved);
    const right = Math.max(...Array.from({ length: moved - from }, (_, i) => box_of(el, from + i).right));
    const line = box_of(el, from);
    return { el, m: { point: point_at(el, moved), on_right, rect: new DOMRect(right, line.top, ellipsis_width(el), line.height) } };
  }
  const last = box_of(el, c.last);
  for (let i = from; i < to; i++) {
    const rect = box_of(el, i);
    const past = on_right ? rect.left > last.left + 0.5 : rect.right < last.right - 0.5;
    assert_equals(!past, c.visible(i),
      `precondition: character ${i - from + 1} of the line, ${JSON.stringify(c.text[i])}, should be ${c.visible(i) ? 'on the visible side' : 'past the cut'}`);
  }
  assert_true(el.scrollWidth > el.clientWidth || !!c.clamp, 'precondition: the line overflows, so it draws an ellipsis');
  return {
    el, m: {
      point: point_at(el, c.point), on_right,
      rect: new DOMRect(on_right ? last.right : last.left - ellipsis_width(el), last.top, ellipsis_width(el), last.height),
    },
  };
}
