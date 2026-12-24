// Helpers for the form-factor tests. Load after /resources/testharness.js and support/media-queries.js.
'use strict';

const FORM_FACTORS = ['desktop', 'mobile', 'tablet', 'tv', 'watch', 'xr', 'eink', 'automotive', 'other'];

// A keyword that isn't in the closed list, from the spec's own example (#new-keywords).
const NEW_KEYWORD = 'projector';

const matching_form_factors = (win = window) => FORM_FACTORS.filter((value) => win.matchMedia(`(form-factor: ${value})`).matches);

// The document's form factors, as matchMedia() reports them. It fails the calling subtest in a user agent without the
// feature, so a subtest that starts with it can't pass there.
function current_form_factors(win = window) {
  const matching = matching_form_factors(win);
  assert_greater_than(matching.length, 0, 'precondition: at least one form factor matches (#feature)');
  return matching;
}

// The coarse form factor (#reduced-exposure): mobile if the user agent reports itself as mobile in the client hint,
// in navigator.userAgentData.mobile, or with a "Mobile" token in its User-Agent header, and desktop otherwise. HTML
// defines navigator.userAgent and the header by the same default User-Agent value.
const coarse_form_factor = ({ mobile, userAgent }) => (mobile || /\bMobile\b/.test(userAgent) ? 'mobile' : 'desktop');

const presented = (win = window) => ({
  mobile: win.navigator.userAgentData ? win.navigator.userAgentData.mobile : null,
  userAgent: win.navigator.userAgent,
});

// The form factors that the user agent reports in its client hint, as keywords: lowercased (#source), with other for a
// kind of device that has no keyword (#feature). Null without the client hint.
async function hinted_form_factors() {
  if (!navigator.userAgentData?.getHighEntropyValues) return null;
  const { formFactors } = await navigator.userAgentData.getHighEntropyValues(['formFactors']);
  if (!formFactors) return null;
  const keywords = formFactors.map((value) => value.toLowerCase()).map((value) => (FORM_FACTORS.includes(value) ? value : 'other'));
  return [...new Set(keywords)];
}

// What a document's form factors must be with that client hint, sorted. Only the user agent knows whether the device is
// a television, so `current`, the form factors that match, says so.
function expected_form_factors(hinted, current) {
  const television = current.includes('tv');
  // An empty hint is other, except on a television, where it is tv alone (#feature).
  if (!hinted.length) return [television ? 'tv' : 'other'];
  if (!television) return [...hinted].sort();
  // The hint can't say tv (#tv). Whether other stays beside it, for a value with no keyword, the spec doesn't say.
  return [...new Set([...hinted, 'tv'])].filter((value) => value !== 'other' || current.includes('other')).sort();
}

// Resolves with the message that support/report.html posts from a frame opened with ?id=<id>.
function report_from(t, id) {
  return new Promise((resolve) => {
    const listener = ({ data }) => { if (data?.id === id) resolve(data); };
    addEventListener('message', listener);
    t.add_cleanup(() => removeEventListener('message', listener));
  });
}

let reports = 0;
const report_url = (id, origin = location.origin) => `${origin}${new URL('support/report.html', location.href).pathname}?id=${id}`;

// Loads a page that reports its form factors in a frame with the given attributes, and resolves with the report.
// `src` makes the frame's URL from the report's id.
function frame_report(t, attributes, src) {
  const id = `frame-${++reports}`;
  const report = report_from(t, id);
  const frame = document.createElement('iframe');
  for (const [key, value] of Object.entries(attributes)) frame.setAttribute(key, value);
  frame.src = src(id);
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  return report;
}

// Checks a report from a document that isn't allowed to use ch-ua-form-factors.
function assert_restricted(report, where) {
  assert_array_equals(report.matching, [coarse_form_factor(report)], `${where}: the restricted value, which is the coarse form factor, and no other (#frames)`);
  assert_true(report.boolean, `${where}: (form-factor) is true (#feature)`);
  assert_true(report.rule, `${where}: style rules agree with matchMedia()`);
}

// Checks a report from a document that is allowed to use it, which has the same form factors as this document.
function assert_unrestricted(report, where) {
  assert_array_equals(report.matching, current_form_factors(), `${where}: the same form factors as the top-level document (#frames)`);
  assert_true(report.boolean, `${where}: (form-factor) is true (#feature)`);
  assert_true(report.rule, `${where}: style rules agree with matchMedia()`);
}
