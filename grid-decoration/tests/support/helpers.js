// Helpers for the CSS Grid Decoration tests.

// Waits until layout has settled: sizes and positions that depend on a query's answer or on another box are final after a frame.
async function settled() {
  for (let i = 0; i < 4; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
}

// The rest is used by the files that came with REQUIREMENTS.md, and by the preconditions of the older ones. Assertion
// messages end with the section of https://arronei.github.io/CSS-Additions/grid-decoration/spec/ that they check.

// The style of one decoration. A browser without the feature, or without that row, column, cell, or area, has no value for it.
const decoration = (grid, pseudo, property) => getComputedStyle(grid, pseudo).getPropertyValue(property);

// Adds HTML, and a style sheet with these rules, for the length of a subtest. Returns the first element.
async function show(t, html, css = '') {
  const holder = document.createElement('div');
  holder.innerHTML = `<style>${css}</style>${html}`;
  document.body.append(holder);
  t.add_cleanup(() => holder.remove());
  await settled();
  return holder.children[1];
}

// Positive precondition: a rule for a grid's second row has an effect in this document. It fails without the feature.
async function assert_feature_active(t) {
  const probe = await show(t, '<div class="active-probe" style="display: grid; grid-template: 10px 10px / 10px"></div>',
    '.active-probe::grid-row(2) { background-color: rgb(9, 8, 7); }');
  assert_equals(decoration(probe, '::grid-row(2)', 'background-color'), 'rgb(9, 8, 7)',
    'precondition: ::grid-row(2) matches the second row of a grid (#pseudos)');
}

const items = (count) => '<i></i>'.repeat(count);

// Which of a grid's rows or columns a selector's argument matches, as numbers from line 1. `count` is how many there are
// after line 1. Each one has to match another rule first, so an empty list means something.
async function matched_tracks(t, kind, argument, { html, css = '', count }) {
  const grid = await show(t, html, `${css}
    .grid::grid-${kind}(n) { --exists: yes; }
    .grid::grid-${kind}(${argument}) { --hit: yes; }`);
  const found = [];
  for (let n = 1; n <= count; n++) {
    assert_equals(decoration(grid, `::grid-${kind}(${n})`, '--exists').trim(), 'yes', `precondition: ${kind} ${n} exists, and n matches it (#pseudos)`);
    if (decoration(grid, `::grid-${kind}(${n})`, '--hit').trim() === 'yes') found.push(n);
  }
  return found;
}

// Marks a reftest as ready to be captured, once a change has been made after the first frames were painted.
async function change_then_capture(change) {
  await settled();
  try {
    await change(); // Without the feature, insertRule() throws. The page is captured all the same, and doesn't match.
  } finally {
    await settled();
    document.documentElement.classList.remove('reftest-wait');
  }
}
