// Helpers for the CSS Position Obstacles tests.

// Waits until layout has settled: sizes and positions that depend on a query's answer or on another box are final after a frame.
async function settled() {
  for (let i = 0; i < 4; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
}

// The rest is used by the files that came with REQUIREMENTS.md, and by assert_avoids_now().
//
// The fixture is a 400px by 200px map with a 40px by 20px anchor, .point, at (180, 90), and a 40px by 30px box, .tip,
// that is anchored to it, prefers the top, and falls back to bottom, right, and left. Every rectangle below is relative
// to the map. The tip's place in each position follows from css-anchor-position-1 (#position-area): it touches the
// anchor on that side and is centered on it on the other axis.
//
//   top (180, 60)   bottom (180, 110)   right (220, 85)   left (140, 85)
const PLACES = { top: [180, 60], bottom: [180, 110], right: [220, 85], left: [140, 85] };

document.head.append(Object.assign(document.createElement('style'), {
  textContent: `
    .fixture { position: relative; width: 400px; height: 200px; anchor-scope: all; }
    .fixture > *, .fixture .abs { position: absolute; box-sizing: border-box; }
    .fixture .point { left: 180px; top: 90px; width: 40px; height: 20px; anchor-name: --point; }
    .fixture .tip { width: 40px; height: 30px; position-anchor: --point; position-area: top; position-try-fallbacks: bottom, right, left; }`,
}));

const POINT = '<div class="abs point"></div>';
// An obstacle named --wall, unless its style names it otherwise.
const box = (x, y, width, height, style = '', content = '') =>
  `<div class="abs wall" style="left: ${x}px; top: ${y}px; width: ${width}px; height: ${height}px; anchor-name: --wall; ${style}">${content}</div>`;
// The box that avoids --wall, unless its style says otherwise.
const tip_html = (style = '', content = '') => `<div class="abs tip" style="position-avoid: --wall; ${style}">${content}</div>`;
// Obstacles that cover part of the tip in one position and leave the others free.
const ON_TOP = box(170, 40, 60, 40);
const ON_BOTTOM = box(170, 120, 60, 40);

// Shows a map with the point and this HTML until the subtest ends, or until the next show().
async function show(t, html, { point = POINT, prepare } = {}) {
  document.querySelector('.fixture')?.remove();
  const map = document.createElement('div');
  map.className = 'fixture';
  map.innerHTML = point + html;
  prepare?.(map);
  const frames = [...map.querySelectorAll('iframe')].map((frame) => new Promise((resolve) => { frame.onload = resolve; }));
  document.body.append(map);
  t.add_cleanup(() => { map.remove(); });
  await Promise.all(frames);
  await settled();
  return map;
}

// Where an element is in the map: [left, top].
function place_of(el, map = document.querySelector('.fixture')) {
  const [a, b] = [map.getBoundingClientRect(), el.getBoundingClientRect()];
  return [b.left - a.left, b.top - a.top];
}
function assert_place(expected, message, el = document.querySelector('.fixture .tip')) {
  const [x, y] = PLACES[expected] ?? expected;
  const [left, top] = place_of(el);
  const name = Object.keys(PLACES).find((key) => Math.abs(PLACES[key][0] - left) <= 0.5 && Math.abs(PLACES[key][1] - top) <= 0.5);
  assert_true(Math.abs(left - x) <= 0.5 && Math.abs(top - y) <= 0.5,
    `${message}: the box should be ${PLACES[expected] ? `at the ${expected}, ` : ''}at (${x}, ${y}), and is at (${left}, ${top})${name ? `, the ${name}` : ''}`);
}

// For a case where something has no effect: first a control, which differs only in the condition under test and makes the
// box move, so the case fails in a browser without the feature; then the case.
async function assert_only_control_moves(t, { control, moves_to = 'bottom', control_why, html, stays_at = 'top', why, options, control_options }) {
  await show(t, control, control_options ?? options);
  assert_place(moves_to, `precondition: ${control_why}`);
  await show(t, html, options);
  assert_place(stays_at, why);
}

// Positive precondition: a box that names an obstacle on its first position takes its second. It uses inline styles only, so
// a page's own styles don't reach it.
async function assert_avoids_now() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position: fixed; left: 0; top: 0; width: 100px; height: 100px; anchor-scope: all; visibility: visible';
  const part = (style) => `<div style="position: absolute; box-sizing: border-box; margin: 0; ${style}"></div>`;
  probe.innerHTML = part('left: 40px; top: 40px; width: 20px; height: 20px; anchor-name: --probe-point') +
    part('left: 40px; top: 20px; width: 20px; height: 20px; anchor-name: --probe-wall') +
    part('width: 20px; height: 20px; position-anchor: --probe-point; position-area: top; position-try-fallbacks: bottom; position-avoid: --probe-wall');
  document.body.append(probe);
  await settled();
  const top = probe.lastChild.getBoundingClientRect().top - probe.getBoundingClientRect().top;
  probe.remove();
  assert_approx_equals(top, 60, 0.5, 'precondition: a box whose first position covers an obstacle takes the next one (#fallback)');
}
