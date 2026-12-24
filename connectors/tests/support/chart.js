// The chart that the files that came with REQUIREMENTS.md use, and the checks of paths in it. Needs support/helpers.js.
//
// The fixture is a 400px by 300px chart with two anchors, --a and --b, 60px by 40px unless a test gives their size. All
// coordinates are relative to the chart's padding box, so they are also those of a path() on a box at its left top corner.
document.head.append(Object.assign(document.createElement('style'), {
  textContent: `
    .fixture { position: relative; width: 400px; height: 300px; }
    .fixture > *, .fixture .abs { position: absolute; box-sizing: border-box; margin: 0; }
    .fixture .dot { left: 0; top: 0; width: 20px; height: 20px; }
    .fixture .dot > * { position: absolute; left: 10px; top: 10px; width: 0; height: 0; }
    .fixture .dot > * + * { left: 20px; }`,
}));

// An anchor: [left, top, width, height].
const anchor = (name, [x, y, width = 60, height = 40], style = '', content = '') =>
  `<div class="abs anchor" style="left: ${x}px; top: ${y}px; width: ${width}px; height: ${height}px; anchor-name: ${name}; ${style}">${content}</div>`;
// A box on a path. Its center is on the path, and its second child is in front of that by 10px, to show which way it faces.
const dot = (path, distance = '0%', style = '') =>
  `<div class="abs dot" style="offset-path: ${path}; offset-distance: ${distance}; ${style}"><i></i><i></i></div>`;

// Shows a chart with this HTML until the subtest ends, or until the next show().
async function show(t, html, { chart_style = '', prepare } = {}) {
  document.querySelector('.fixture')?.remove();
  const chart = document.createElement('div');
  chart.className = 'fixture';
  chart.style.cssText = chart_style;
  chart.innerHTML = html;
  prepare?.(chart);
  document.body.append(chart);
  t.add_cleanup(() => { chart.remove(); });
  await settled();
  return chart;
}

const position = (el) => { const { left, top } = el.getBoundingClientRect(); return [left, top]; };
const center_of = (box) => position(box.firstChild);
const show_point = (point) => `(${point.map((n) => Math.round(n * 100) / 100).join(', ')})`;
function assert_point(actual, expected, message, tolerance = 0.5) {
  assert_true(Math.abs(actual[0] - expected[0]) <= tolerance && Math.abs(actual[1] - expected[1]) <= tolerance,
    `${message}: expected ${show_point(expected)}, got ${show_point(actual)}`);
}

// Checks that a connector() is this path, given in SVG's syntax with coordinates that the test worked out from the spec. It
// compares boxes at 21 distances along the connector() with boxes on the same path in path(), so the shape, the direction,
// and the length all have to agree. `between` is HTML between the anchors and the boxes.
const DISTANCES = Array.from({ length: 21 }, (_, i) => `${i * 5}%`);
async function assert_path(t, { a, b, value, path, why, a_style, b_style, between = '', box = '', chart_style, faces = false, tolerance = 0.5 }) {
  const anchors = (a ? anchor('--a', a, a_style) : '') + (b ? anchor('--b', b, b_style) : '');
  const distances = faces ? ['7%', '18%', '43%', '57%', '82%', '93%'] : DISTANCES;
  const chart = await show(t, anchors + between + distances.map((distance) => dot(value, distance, box)).join('') +
    distances.map((distance) => dot(`path('${path}')`, distance)).join(''), { chart_style });
  const boxes = [...chart.querySelectorAll('.dot')];
  distances.forEach((distance, i) => {
    const [actual, expected] = [boxes[i], boxes[i + distances.length]];
    assert_point(center_of(actual), center_of(expected), `${why}: ${value} at ${distance}, as in “${path}”`, tolerance);
    if (faces) assert_point(position(actual.lastChild), position(expected.lastChild), `${why}: ${value} at ${distance}: which way the box faces`, tolerance);
  });
}
const path_test = (name, options) => promise_test((t) => assert_path(t, options), name);

// For a path that has to be empty: first a control, which differs only in the condition under test and moves its box, so the
// case fails in a browser without the feature; then the case, whose box is neither moved nor turned. Each is HTML with one box
// that has the id "box" and is at `at`, in the chart, or in the viewport if it is fixed.
async function assert_only_control_moves(t, { control, control_why, control_point, html, why, at = [170, 250], fixed = false, options, control_options = options }) {
  let chart = await show(t, control, control_options);
  let [x, y] = position(chart);
  assert_point(middle(document.getElementById('box')), [x + control_point[0], y + control_point[1]], `precondition: ${control_why}`);
  chart = await show(t, html, options);
  [x, y] = fixed ? [0, 0] : position(chart);
  const el = document.getElementById('box');
  assert_point(middle(el), [x + at[0] + 10, y + at[1] + 10], why);
  const { width, height } = el.getBoundingClientRect();
  assert_point([width, height], [20, 20], `${why}: its size, which a rotation would change`);
}
const middle = (el) => { const { left, top, width, height } = el.getBoundingClientRect(); return [left + width / 2, top + height / 2]; };
// The box for assert_only_control_moves(), at (170, 250) unless it is on a path.
const box = (value, style = '') =>
  `<div id="box" class="abs dot" style="left: 170px; top: 250px; offset-path: ${value}; offset-distance: 0%; offset-rotate: 0deg; ${style}"><i></i><i></i></div>`;

// Where anchor() puts the box of an anchor: a box that covers it, or one far away if anchor() can't use the name.
const probe = (name, style = '') => `<div class="abs probe" style="left: anchor(${name} left, -999px); top: anchor(${name} top, -999px); ` +
  `width: anchor-size(${name} width, 1px); height: anchor-size(${name} height, 1px); ${style}"></div>`;
function side_of(el, side) {
  const { left, top, right, bottom } = el.getBoundingClientRect();
  return { top: [(left + right) / 2, top], right: [right, (top + bottom) / 2], bottom: [(left + right) / 2, bottom], left: [left, (top + bottom) / 2] }[side];
}

// Positive precondition for the manual page: a box on a connector() is on the line between two anchors, and border-shape takes
// one. It uses inline styles only, so a page's own styles don't reach it.
async function assert_connects_now() {
  assert_true(CSS.supports('border-shape', 'connector(--a, --b)'), 'precondition: border-shape takes connector() (#connector)');
  const host = document.createElement('div');
  host.style.cssText = 'position: fixed; left: 0; top: 0; width: 100px; height: 100px; anchor-scope: all; opacity: 0; pointer-events: none';
  const part = (style) => `<div style="position: absolute; box-sizing: border-box; margin: 0; width: 20px; height: 20px; ${style}"></div>`;
  host.innerHTML = part('left: 0; top: 0; anchor-name: --probe-a') + part('left: 80px; top: 40px; anchor-name: --probe-b') +
    part('left: 0; top: 80px; offset-path: connector(--probe-a, --probe-b); offset-distance: 50%; offset-rotate: 0deg');
  document.body.append(host);
  await settled();
  const [x, y] = middle(host.lastChild);
  host.remove();
  // From (20, 10) to (80, 50).
  assert_point([x, y], [50, 30], 'precondition: a box halfway along a connector() is between the two anchors (#using)');
}
