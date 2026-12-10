// Helpers for the position-anchor: pointer tests. Load after testharness.js, testdriver.js, testdriver-vendor.js, and
// testdriver-actions.js.
'use strict';

// Trusted pointer input at a point in the viewport.
const move_to = (x, y) => new test_driver.Actions().pointerMove(x, y).send();
const click_at = (x, y) => new test_driver.Actions().pointerMove(x, y).pointerDown().pointerUp().send();

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Asserts that an element's border box has its top-left corner at a point in the viewport.
function assert_corner_at(element, x, y, description = '') {
  const rect = element.getBoundingClientRect();
  assert_approx_equals(rect.left, x, 1, `${description} left`);
  assert_approx_equals(rect.top, y, 1, `${description} top`);
}

// Hides every open popover when the test ends.
function close_popovers(t) {
  t.add_cleanup(() => document.querySelectorAll(':popover-open').forEach((popover) => popover.hidePopover()));
}
