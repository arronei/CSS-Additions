// Helpers for the platform tests. Load after /resources/testharness.js and support/media-queries.js.
'use strict';

const PLATFORMS = ['windows', 'macos', 'ios', 'android', 'linux', 'chromeos', 'other'];

// A keyword that isn't in the closed list, from the spec's own example (#new-keywords).
const NEW_KEYWORD = 'harmonyos';

const matching_platforms = (win = window) => PLATFORMS.filter((value) => win.matchMedia(`(platform: ${value})`).matches);

// The document's platform, as matchMedia() reports it. It fails the calling subtest in a user agent without the
// feature, so a subtest that starts with it can't pass there.
function current_platform(win = window) {
  const matching = matching_platforms(win);
  assert_equals(matching.length, 1, `precondition: exactly one platform matches (#feature); matching: [${matching}]`);
  return matching[0];
}

// The keyword for the reported platform (#platform-source): step 1's table for navigator.userAgentData.platform, or,
// where that doesn't exist, step 2's platform identified by the User-Agent header. HTML defines navigator.userAgent
// and the header by the same default User-Agent value, so the string stands in for the header.
function reported_platform({ hint, userAgent }) {
  if (hint !== null) {
    return {
      'Android': 'android', 'Chrome OS': 'chromeos', 'Chromium OS': 'chromeos', 'iOS': 'ios', 'Linux': 'linux',
      'macOS': 'macos', 'Windows': 'windows',
    }[hint] ?? 'other';
  }
  // The spec has no algorithm for this step. These are the usual tokens, in an order that finds Android and ChromeOS
  // before Linux. Two kinds of string could rightly be other instead: a television's that also says Linux ("Web0S;
  // Linux/SmartTV", "Linux; Tizen"), and one that names a BSD beside X11. Check such a browser by hand.
  if (/Windows/.test(userAgent)) return 'windows';
  if (/iPhone|iPad|iPod/.test(userAgent)) return 'ios';
  if (/Android/.test(userAgent)) return 'android';
  if (/CrOS/.test(userAgent)) return 'chromeos';
  if (/Macintosh|Mac OS X/.test(userAgent)) return 'macos';
  if (/Linux|X11|BSD/.test(userAgent)) return 'linux';
  return 'other';
}

const presented = (win = window) => ({
  hint: win.navigator.userAgentData ? win.navigator.userAgentData.platform : null,
  userAgent: win.navigator.userAgent,
});

// Resolves with the message that support/report.html posts from a frame or window opened with ?id=<id>.
function report_from(t, id) {
  return new Promise((resolve) => {
    const listener = ({ data }) => { if (data?.id === id) resolve(data); };
    addEventListener('message', listener);
    t.add_cleanup(() => removeEventListener('message', listener));
  });
}

// Checks a report against the platform the reporting document's user agent presents.
function assert_reported(report, where) {
  assert_array_equals(report.matching, [reported_platform(report)], `${where}: the reported platform, and no other (#platform-source)`);
  assert_true(report.boolean, `${where}: (platform) is true (#feature)`);
  assert_true(report.rule, `${where}: a style rule agrees with matchMedia()`);
}
