'use strict';

// Inserts markup for one test, waits a frame, and removes it afterward. Returns a lookup by id. A browser that
// supports scroll-sync needs no wait; a polyfill reads the new styles at the next frame.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = `<style>.pane { overflow: hidden; width: 100px; height: 100px; }</style>${html}`;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await frame();
  return (id) => container.querySelector(`#${id}`);
}

// A 100 by 100 pane with overflow: hidden, so there are no scrollbars to change its size. Its content is 500 by 500
// unless `size` says otherwise, so it can scroll 400px each way.
const pane = (id, style = '', size = 'width: 500px; height: 500px') =>
  `<div id="${id}" class="pane" style="${style}"><div style="${size}"></div></div>`;

// The spec moves the group while the source is scrolled. A polyfill can only move it when the scroll event fires, at
// the next frame, so tests check after a frame, except the one that checks the timing itself.
const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const offsets = (...panes) => panes.map((p) => [p.scrollTop, p.scrollLeft]);

// Content for panes with more or less to scroll: TALL can scroll 1000px down, and SHORT 100px. Both can scroll 400px
// sideways, as the default can.
const TALL = 'width: 500px; height: 1100px';
const SHORT = 'width: 500px; height: 200px';

// A pane in the group --g, or with the scroll-sync value given.
const member = (id, sync = '--g', style = '', size = undefined) => pane(id, `scroll-sync: ${sync}; ${style}`, size);

// A pane that snaps to multiples of 100px down (five 100px blocks), with more styles.
const snapper = (id, style) => `<div id="${id}" class="pane" style="scroll-snap-type: y mandatory; ${style}">` +
  `${'<div style="height: 100px; scroll-snap-align: start"></div>'.repeat(5)}</div>`;

const tops = (...panes) => panes.map((p) => p.scrollTop);
const frames = async (count) => { for (let i = 0; i < count; i++) await frame(); };

// Assertion messages read "<what the spec expects> (<section>)", where <section> is an anchor in
// https://arronei.github.io/CSS-Additions/scroll-sync/spec/.
//
// The positive precondition of a subtest that checks that something does NOT move: in the same subtest, a member of
// the same group as `source` follows it. Without the feature this fails, so the assertions after it can't pass
// vacuously.
async function assert_group_moves(source, follower, top = 100) {
  assert_not_equals(source.scrollTop, top, `precondition: #${source.id} starts away from ${top}`);
  source.scrollTop = top;
  assert_equals(source.scrollTop, top, `precondition: #${source.id} can be scrolled to ${top}`);
  await frame();
  assert_equals(follower.scrollTop, top,
    `precondition: #${follower.id}, in the same scroll sync group, follows #${source.id} (#synchronizing)`);
}

// Two panes in a group of their own, for that precondition in a subtest whose own panes shouldn't move first.
const PROBE = member('probe1', '--probe') + member('probe2', '--probe');
const assert_probe = ($) => assert_group_moves($('probe1'), $('probe2'));

// Waits for the next scrollend event at a target, or a timeout, so a test can't hang when none comes.
function scrollend(target, ms = 3000) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), ms);
    target.addEventListener('scrollend', () => { clearTimeout(timer); resolve(true); }, { once: true });
  });
}

// Replaces an element's scroll-sync declarations. It goes through the style attribute, so a subtest about what a change
// of style does doesn't also depend on the CSSOM knowing the properties, which scroll-sync-parsing.html checks.
function setSync(el, declaration) {
  const others = (el.getAttribute('style') ?? '').replace(/(?:--)?scroll-sync[^;]*(?:;|$)/g, '').trim().replace(/;?$/, ';');
  el.setAttribute('style', `${others === ';' ? '' : `${others} `}${declaration}`);
}

// Waits until the panes have moved and then stayed still for ten frames, for a scroll by the user, which can take
// several steps. A scrollend event isn't enough: a member that follows can end one instant scroll for each step.
async function moved_and_settled(panes, ms = 3000) {
  const start = performance.now();
  const at = () => JSON.stringify(offsets(...panes));
  const first = at();
  let last = first;
  for (let still = 0; still < 10 && performance.now() - start < ms;) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const now = at();
    still = now === last && now !== first ? still + 1 : 0;
    last = now;
  }
}
