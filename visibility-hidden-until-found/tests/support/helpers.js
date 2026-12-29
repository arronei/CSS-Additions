// Shared by the visibility-hidden-until-found tests. Each assertion message says what the spec expects and which section
// says so: "<what>: <expectation> (#<section>)".
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html, parent = document.body) {
  const container = document.createElement('div');
  container.innerHTML = html;
  parent.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

// Positive precondition for a hidden-until-found root. In a browser without the value the declaration is dropped and this
// fails (parsing.html checks the computed visibility), so a later "is hidden" or "has no effect" assertion can't pass there by accident.
function assert_root(el, what = `#${el.id}`) {
  const style = getComputedStyle(el);
  assert_equals(style.contentVisibility, 'hidden', `${what}: content-visibility of a root computes to hidden (#the-root)`);
  assert_in_array(style.position, ['absolute', 'fixed'], `${what}: a root is out of the flow (#the-root)`);
}

// The elements at the middle of el that are el or inside it.
function hits(el) {
  const { left, top, width, height } = el.getBoundingClientRect();
  return document.elementsFromPoint(left + width / 2, top + height / 2).filter((hit) => el.contains(hit));
}

const frames = (n = 2) => new Promise((resolve) => {
  const step = () => (--n < 0 ? resolve() : requestAnimationFrame(step));
  step();
});
