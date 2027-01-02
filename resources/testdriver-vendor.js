// Stand-in for web-platform-tests' /resources/testdriver-vendor.js, where a test runner plugs in real user input.
// In WPT, the runner's own file is served at this path instead.
//
// tools/run-tests.mjs drives Chrome over the DevTools protocol and gives the page a __testdriver function.
// Opened any other way, testdriver keeps its defaults, which wait for the person running the test to act.
(() => {
  if (typeof __testdriver !== 'function') return;

  const pending = new Map();
  let lastId = 0;
  window.__testdriverReply = (id, error, value) => {
    const { resolve, reject } = pending.get(id);
    pending.delete(id);
    if (error) reject(new Error(error));
    else resolve(value);
  };
  const call = (command, ...args) => new Promise((resolve, reject) => {
    const id = ++lastId;
    pending.set(id, { resolve, reject });
    __testdriver(JSON.stringify({ id, command, args }));
  });

  // Elements can't cross to the runner. Pointer origins become viewport coordinates, from the element's center as
  // WebDriver defines it, rounded down to whole pixels, and accessibility queries look the element up here by number.
  function viewportOrigins(actions) {
    for (const source of actions) {
      for (const action of source.actions) {
        if (!(action.origin instanceof Element)) continue;
        const rect = action.origin.getClientRects()[0];
        action.x += Math.floor(rect.left + rect.width / 2);
        action.y += Math.floor(rect.top + rect.height / 2);
        action.origin = 'viewport';
      }
    }
    return actions;
  }
  const targets = window.__testdriverTargets = new Map();
  function accessibility(command, element) {
    const id = ++lastId;
    targets.set(id, element);
    return call(command, id).finally(() => targets.delete(id));
  }

  test_driver_internal.bidi.emulation.set_locale_override = ({ locale }) => call('locale', { locale });
  Object.assign(test_driver_internal, {
    in_automation: true,
    click: (element, { x, y }) => call('click', { x: Math.floor(x), y: Math.floor(y) }),
    send_keys(element, keys) {
      // As WebDriver's Element Send Keys does, focus the element first, with the caret at the end.
      if (document.activeElement !== element) {
        element.focus();
        try {
          element.setSelectionRange(element.value.length, element.value.length);
        } catch {}
      }
      return call('keys', keys);
    },
    action_sequence: (actions) => call('actions', viewportOrigins(actions)),
    set_permission: (params) => call('permission', params),
    get_computed_role: (element) => accessibility('role', element),
    get_computed_label: (element) => accessibility('label', element),
  });
})();
