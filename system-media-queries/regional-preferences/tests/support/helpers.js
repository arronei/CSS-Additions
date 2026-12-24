// Helpers for the regional preference tests. Load after /resources/testharness.js and support/media-queries.js. The
// first two functions don't need testharness.js, so the manual page uses this file too.
'use strict';

const WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const FEATURES = {
  'hour-cycle': ['h12', 'h23'],
  'measurement-system': ['metric', 'uksystem', 'ussystem'],
  'temperature-unit': ['celsius', 'fahrenheit'],
  'first-day-of-week': WEEKDAYS,
};
const NAMES = Object.keys(FEATURES);
const query = (name, value) => `(${name}: ${value})`;

// The four values of a document: { 'hour-cycle': 'h12', … }. A feature that isn't known, or that has more than one value,
// gives a text that is no value.
function read_values(win = window) {
  return Object.fromEntries(Object.entries(FEATURES).map(([name, values]) => {
    const matching = values.filter((value) => win.matchMedia(query(name, value)).matches);
    return [name, matching.length === 1 ? matching[0] : `[${matching}]`];
  }));
}

// The values for a locale, from Intl's own data, and, for the two features that Intl has no API for, from CLDR 48's
// measurementData, as the spec's notes quote it (#measurement-system, #temperature-unit). A new CLDR release could move
// a region. Where Intl doesn't know the start of the week, first-day-of-week is null.
//
// hour-cycle is what Intl.DateTimeFormat resolves for the locale (#hour-cycle). It is null where Intl has no such locale and
// falls back to one of another language or region, as Chrome does for "en-RU": the spec then gives two answers.
function values_for(tag) {
  const locale = new Intl.Locale(tag);
  const { language, region = '001' } = locale.maximize();
  const resolved = new Intl.DateTimeFormat(tag, { hour: 'numeric' }).resolvedOptions();
  const used = new Intl.Locale(resolved.locale).maximize();
  const week = locale.getWeekInfo?.() ?? locale.weekInfo;
  return {
    'hour-cycle': used.language === language && (used.region ?? '001') === region ? clock(resolved.hourCycle) : null,
    'measurement-system': { US: 'ussystem', LR: 'ussystem', GB: 'uksystem', MM: 'uksystem' }[region] ?? 'metric',
    'temperature-unit': ['US', 'BS', 'BZ', 'KY', 'PW', 'PR'].includes(region) ? 'fahrenheit' : 'celsius',
    'first-day-of-week': week ? WEEKDAYS[week.firstDay - 1] : null,
  };
}

// h11 and h12 are the 12-hour clock, and h23 and h24 the 24-hour one (#hour-cycle).
const clock = (cycle) => (['h11', 'h12'].includes(cycle) ? 'h12' : 'h23');

// The values for the locale that Intl uses by default (#locale, step 2). hour-cycle is the clock that Intl formats a
// time with when script gives no locale (#hour-cycle), also where the user agent gives Intl the operating system's clock. A
// unit or a first day of the week chosen in the operating system doesn't show in Intl, so the features must not have it
// either (#consistency), and the locale's own are right.
function intl_values() {
  const { locale, hourCycle } = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions();
  return { ...values_for(locale), 'hour-cycle': clock(hourCycle) };
}

// The HTTP locale (#locale), without any Unicode locale extension. navigator.languages stands in for the
// Accept-Language header: HTML says that user agents should use the same list for both.
const http_locale = () => new Intl.Locale((navigator.languages[0] ?? 'und-001').split(';')[0].trim()).baseName;
const http_values = () => values_for(http_locale());

const same_values = (actual, expected) => NAMES.every((name) => (expected[name] ?? actual[name]) === actual[name]);

// Checks that every feature has exactly one of its values, in style rules too, and returns the values. It fails in a user
// agent without the features, so a subtest that calls it can't pass there.
function current_values(win = window) {
  const values = read_values(win);
  for (const name of NAMES) {
    assert_in_array(values[name], FEATURES[name], `precondition: exactly one value of ${name} matches (#features)`);
    assert_true(win.matchMedia(`(${name})`).matches, `(${name}) is always true (#features)`);
    assert_true(rule_matches(query(name, values[name]), win.document), `a style rule under ${query(name, values[name])} applies`);
  }
  return values;
}

function assert_values(actual, expected, where) {
  for (const name of NAMES) {
    if (expected[name] === null) continue; // Intl doesn't tell: see values_for(). current_values() checked the rest.
    assert_equals(actual[name], expected[name], `${where}: ${name}`);
  }
}

// Checks the values of a document with script. In a reduced-exposure context, such as some private windows, the HTTP
// locale is right there instead of Intl's (#locale, step 1), and only the user agent knows whether it is in one. So
// the HTTP locale's values, where they differ, give PRECONDITION_FAILED: right in such a context, and wrong elsewhere.
function assert_intl_values(actual, where, expected = intl_values(), http = http_values()) {
  const other = new Intl.DateTimeFormat().resolvedOptions().locale !== http_locale();
  if (other && !same_values(actual, expected) && same_values(actual, http)) {
    assert_implements_optional(false, `${where} has the values of the HTTP locale, not of Intl's default locale, which is right only in a reduced-exposure context`);
  }
  assert_values(actual, expected, `${where}, whose regional locale is Intl's default locale (#locale)`);
}

// A document that the parent page can read, but whose own script doesn't run.
async function no_script_frame(t, html) {
  const frame = await add_frame(t, { sandbox: 'allow-same-origin' }, `${html}<script>document.documentElement.id = 'ran';<\/script>`);
  assert_equals(frame.contentDocument.documentElement.id, '', 'precondition: scripting is disabled in the frame');
  return frame;
}

// Loads support/report.html in a frame, and resolves with the values and Intl's default locale there. With `nest`, a page
// of that origin embeds one of the test's own origin, which reports.
let reports = 0;
function frame_report(t, { origin = location.origin, attributes = {}, nest = false } = {}) {
  const id = `frame-${++reports}`;
  const url = (at) => `${at}${new URL('support/report.html', location.href).pathname}`;
  const frame = document.createElement('iframe');
  for (const [name, value] of Object.entries(attributes)) frame.setAttribute(name, value);
  frame.src = nest ? `${url(origin)}?nest=${encodeURIComponent(`${url(location.origin)}?id=${id}`)}` : `${url(origin)}?id=${id}`;
  return new Promise((resolve) => {
    const listener = ({ data }) => { if (data?.id === id) resolve(data); };
    addEventListener('message', listener);
    t.add_cleanup(() => { removeEventListener('message', listener); frame.remove(); });
    document.body.append(frame);
  });
}

// The values in an SVG image, which has a document but no script. For each keyword there is a pixel, which a rule under
// the query paints green, and a canvas reads. A feature without exactly one value gives a text that is no value.
async function values_in_svg_image() {
  const queries = Object.entries(FEATURES).flatMap(([name, values]) => values.map((value) => [name, value]));
  const css = queries.map(([name, value], i) => `@media ${query(name, value)} { #pixel${i} { fill: lime; } }`).join('\n');
  const pixels = queries.map((_, i) => `<rect id="pixel${i}" x="${i}" width="1" height="1"/>`).join('');
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${queries.length}" height="1"><style>rect { fill: red; } ${css}</style>${pixels}</svg>`)}`;
  await image.decode();
  const context = Object.assign(document.createElement('canvas'), { width: queries.length, height: 1 }).getContext('2d');
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, queries.length, 1);
  return Object.fromEntries(NAMES.map((name) => {
    const matching = queries.filter(([feature], i) => feature === name && data[i * 4 + 1] > 128).map(([, value]) => value);
    return [name, matching.length === 1 ? matching[0] : `[${matching}]`];
  }));
}
