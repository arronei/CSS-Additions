// Runs the conformance tests in each proposal's tests/ folder in headless Chrome and prints the results, without a
// web-platform-tests checkout. Adapted from HTML-Additions' tools/run-tests.mjs; the modes work the same way.
//
// Usage:  node tools/run-tests.mjs [--polyfill [--update-expectations] | --baseline] [path ...]
//
// --polyfill loads each proposal's polyfill before its tests, which checks the polyfills and the tests together. The
// polyfill is the scripts that the proposal's polyfill/test.html loads.
// Without it, the tests run against the browser alone; set CHROME to a build that implements the proposals.
// --baseline runs the tests, with no polyfill, in a browser assumed NOT to implement the proposals (a stock build),
// to find tests that would pass without the feature and so prove nothing. A proposal's tests/baseline-passes.json
// lists the subtests that are meant to pass anyway, { "<test file>": { "<subtest name>": "why", … } }: no-regression
// guards for behavior the proposal must not change. The run fails when any other subtest passes (printed as "passes
// without the feature"), or a listed one fails. For a proposal with no baseline-passes.json, its passes are printed
// as warnings and don't fail the run, so proposals can adopt the list one at a time.
// With --polyfill, a subtest listed in the proposal's polyfill/expected-failures.json is expected to fail, because
// script can't do what the spec asks. The run fails only when a result differs from that list: a new failure, or a
// listed subtest that now passes. A proposal with no list has every failure reported as unexpected; lists are added
// one proposal at a time, after its failures are triaged. --update-expectations rewrites the lists from the run's
// results instead, except for files whose harness didn't finish OK, which it prints and leaves alone.
// A subtest listed in polyfill/varying-results.json may pass or fail: its result depends on timing in the browser.
// Paths narrow the run, for example `outline-radius`, `system-media-queries/keyboard` or
// `z-index/tests/z-index-parsing.html`.
//
// A proposal is any folder with a tests/ folder, so system-media-queries/<feature>/ counts as one. Every
// tests/*.html runs except references (*-ref.html, *-ref.<flags>.html) and manual tests (*-manual.html,
// *-manual.<flags>.html). A page with
// <link rel="match"> or <link rel="mismatch"> and no testharness.js is a reftest.
//
// The server, test-server.mjs, stands in for wptserve: *.https.html tests load over HTTPS from web-platform.test,
// and the others over HTTP, so they aren't secure contexts, as in WPT. See test-server.mjs for what else it does.
//
// Needs Node 22 or later and Chrome; see chrome.mjs. The test harness and the WPT files the tests use are pinned
// copies in resources/, so no network connection is needed. The tests that use testdriver.js get real keyboard,
// mouse, touch and wheel input from the DevTools protocol.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';
import { pixelDifferences } from './compare-screenshots.mjs';
import { proposalOf, startServer } from './test-server.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const FLAGS = ['--polyfill', '--update-expectations', '--baseline'];
const unknownFlags = args.filter((arg) => arg.startsWith('--') && !FLAGS.includes(arg));
function usage(message) {
  console.error(message);
  process.exit(2);
}
if (unknownFlags.length) usage(`Unknown option ${unknownFlags.join(', ')}. The options are ${FLAGS.join(', ')}.`);
const polyfill = args.includes('--polyfill');
const update = polyfill && args.includes('--update-expectations');
const baseline = args.includes('--baseline');
if (args.includes('--update-expectations') && !polyfill) usage('--update-expectations rewrites the --polyfill lists, so it needs --polyfill.');
if (baseline && polyfill) usage('--baseline runs without the polyfills, so it can\'t be combined with --polyfill.');
const filters = args.filter((arg) => !arg.startsWith('--'))
  .map((arg) => arg.replaceAll('\\', '/').replace(/^\.\//, '').replace(/\/$/, ''));

// Every folder named tests/ that isn't inside another one, or inside support/, polyfill/ or patch/.
async function testFolders(dir = '') {
  const found = [];
  for (const entry of await readdir(join(root, dir), { withFileTypes: true })) {
    if (!entry.isDirectory() || /^(\.|_|node_modules$|resources$|support$|polyfill$|patch$|spec$|demo$)/.test(entry.name)) continue;
    const path = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.name === 'tests') found.push(path);
    else found.push(...await testFolders(path));
  }
  return found;
}

const files = [];
const manual = [];
const reftests = new Set();
for (const folder of (await testFolders()).sort()) {
  for (const name of (await readdir(join(root, folder))).sort()) {
    if (!name.endsWith('.html') || /-ref(\.[^/]+)*\.html$/.test(name)) continue;
    const file = `${folder}/${name}`;
    if (/-manual(\.[^/]+)*\.html$/.test(name)) {
      manual.push(file);
      continue;
    }
    files.push(file);
    const source = await readFile(join(root, file), 'utf8');
    if (/<link\s[^>]*rel=["']?(match|mismatch)\b/i.test(source) && !source.includes('/resources/testharness.js')) reftests.add(file);
  }
}
// Archived proposals aren't maintained, so their tests run only when they're named.
const archived = JSON.parse(await readFile(join(root, '_data/archived.json'), 'utf8')).map((proposal) => proposal.folder);
const matches = (file) => (!filters.length && !archived.includes(file.split('/')[0])) || filters.some((filter) => file === filter || file.startsWith(`${filter}/`));
const selected = files.filter(matches);
const skipped = manual.filter(matches);
const unmatched = filters.filter((filter) => ![...files, ...manual].some((file) => file === filter || file.startsWith(`${filter}/`)));
if (unmatched.length) usage(`No tests match ${unmatched.join(', ')}.`);
if (!selected.length) usage(`Only manual tests match ${filters.join(', ')}.`);
const proposalOfFile = (file) => proposalOf(file);
const nameInProposal = (file) => file.slice(proposalOf(file).length + '/tests/'.length); // "x.html"

const server = await startServer(root);
// CHROME_PORT picks the debugging port; without it, Chrome picks a free one.
const chrome = await launchChrome(Number(process.env.CHROME_PORT) || 0, {
  // Scrollbars show, as in WPT's Chrome.
  scrollbars: true,
  flags: [
    // web-platform.test and its other host names, as `wpt make-hosts-file` would set them up.
    `--host-resolver-rules=${server.hostRules}`,
    // The HTTPS server's certificate is a throwaway one, made by certificate.mjs at each run.
    '--ignore-certificate-errors',
    // Everything the tests load is on this computer.
    '--no-proxy-server',
    // A computer with a mouse, (pointer: fine) and (hover: hover), whatever the machine running the tests has.
    '--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2',
  ],
});
const { send, evaluate, on } = chrome;

// testdriver.js commands, sent by resources/testdriver-vendor.js. Keys use WebDriver's code points.
const KEYS = {
  '': ['Backspace', 8], '': ['Tab', 9], '': ['Enter', 13], '': ['Enter', 13],
  '': ['Shift', 16], '': ['Control', 17], '': ['Alt', 18], '': ['Escape', 27],
  '': [' ', 32], '': ['PageUp', 33], '': ['PageDown', 34], '': ['End', 35],
  '': ['Home', 36], '': ['ArrowLeft', 37], '': ['ArrowUp', 38], '': ['ArrowRight', 39],
  '': ['ArrowDown', 40], '': ['Delete', 46], '': ['Meta', 91],
};
const MODIFIER_BITS = { Alt: 1, Control: 2, Meta: 4, Shift: 8 };
let modifiers = 0;
let pointer = { x: 0, y: 0, buttons: 0 };

async function key(type, value) {
  const [name, keyCode] = KEYS[value] ?? [value, /^[a-z0-9]$/i.test(value) ? value.toUpperCase().charCodeAt(0) : 0];
  const bit = MODIFIER_BITS[name] ?? 0;
  if (type === 'keyUp') modifiers &= ~bit;
  // Text is inserted only without Control, Alt, or Meta, which turn a key into a shortcut such as Control+V.
  const text = name === 'Enter' ? '\r' : [...name].length === 1 && !(modifiers & 7) ? name : undefined;
  // Headless Chrome runs an editing shortcut only when the event names the command, so name the common ones.
  const command = type === 'keyDown' && modifiers & 6 && !(modifiers & 9) ? { b: 'bold', i: 'italic', u: 'underline', a: 'selectAll', z: 'undo', y: 'redo' }[name.toLowerCase()] : undefined;
  await send('Input.dispatchKeyEvent', {
    type: type === 'keyUp' ? 'keyUp' : text ? 'keyDown' : 'rawKeyDown',
    key: name, text, unmodifiedText: text, windowsVirtualKeyCode: keyCode, modifiers, ...(command && { commands: [command] }),
  });
  if (type === 'keyDown') modifiers |= bit;
}

const mouse = (type, extra = {}) =>
  send('Input.dispatchMouseEvent', { type, x: pointer.x, y: pointer.y, modifiers, button: pointer.button ?? 'left', buttons: pointer.buttons, ...extra });
// WebDriver's button numbers (testdriver-actions.js ButtonType: LEFT 0, MIDDLE 1, RIGHT 2, BACK 3, FORWARD 4) as CDP's
// button names and `buttons` bits. An action without a button is the left one.
const BUTTONS = [['left', 1], ['middle', 4], ['right', 2], ['back', 8], ['forward', 16]];

// A finger: the position is kept between actions, but events are sent only while it touches the screen.
const touches = new Map(); // source ID to { x, y, down }
async function touch(source, action) {
  const finger = touches.get(source.id) ?? { x: 0, y: 0, down: false };
  touches.set(source.id, finger);
  if (action.type === 'pointerMove') {
    const base = action.origin === 'pointer' ? finger : { x: 0, y: 0 };
    Object.assign(finger, { x: base.x + action.x, y: base.y + action.y });
    if (!finger.down) return;
  }
  if (action.type === 'pointerDown') finger.down = true;
  if (action.type === 'pointerUp') finger.down = false;
  const type = { pointerDown: 'touchStart', pointerMove: 'touchMove', pointerUp: 'touchEnd' }[action.type];
  await send('Input.dispatchTouchEvent', { type, touchPoints: finger.down ? [{ x: finger.x, y: finger.y }] : [], modifiers });
}

let localeOverridden = false;
const browserLanguages = await evaluate('navigator.languages.join()');
const commands = {
  async click({ x, y }) {
    pointer = { x, y, buttons: 0 };
    await mouse('mouseMoved', { button: 'none' });
    pointer.buttons = 1;
    await mouse('mousePressed', { clickCount: 1 });
    pointer.buttons = 0;
    await mouse('mouseReleased', { clickCount: 1 });
  },
  async keys(keys) {
    const held = [];
    for (const value of keys) {
      if (value === '') {
        while (held.length) await key('keyUp', held.pop());
      } else if (MODIFIER_BITS[KEYS[value]?.[0]]) {
        await key('keyDown', value);
        held.push(value);
      } else {
        await key('keyDown', value);
        await key('keyUp', value);
      }
    }
    while (held.length) await key('keyUp', held.pop());
  },
  async actions(sources) {
    touches.clear();
    const ticks = Math.max(...sources.map((source) => source.actions.length));
    // Presses in one sequence without a move between them count up, so two make a double-click.
    let clickCount = 0;
    for (let tick = 0; tick < ticks; tick++) {
      for (const source of sources) {
        const action = source.actions[tick];
        if (!action) continue;
        if (action.type === 'pause') await sleep(action.duration ?? 0);
        else if (source.type === 'key') await key(action.type, action.value);
        else if (source.parameters?.pointerType === 'touch') await touch(source, action);
        else if (action.type === 'pointerMove') {
          const base = action.origin === 'pointer' ? pointer : { x: 0, y: 0 };
          pointer = { ...pointer, x: base.x + action.x, y: base.y + action.y };
          await mouse('mouseMoved', { button: pointer.buttons ? pointer.button ?? 'left' : 'none' });
          clickCount = 0;
        } else if (action.type === 'scroll') {
          // A wheel source's scroll, at x, y in the viewport (testdriver-vendor.js has turned an element origin into
          // viewport coordinates).
          await send('Input.dispatchMouseEvent', {
            type: 'mouseWheel', x: action.x, y: action.y, deltaX: action.deltaX ?? 0, deltaY: action.deltaY ?? 0, modifiers,
          });
        } else if (action.type === 'pointerDown' || action.type === 'pointerUp') {
          const [button, bit] = BUTTONS[action.button ?? 0] ?? BUTTONS[0];
          pointer.buttons = action.type === 'pointerDown' ? pointer.buttons | bit : pointer.buttons & ~bit;
          if (action.type === 'pointerDown') { clickCount++; pointer.button = button; }
          await mouse(action.type === 'pointerDown' ? 'mousePressed' : 'mouseReleased', { clickCount, button });
        }
      }
    }
  },
  async permission({ descriptor, state }) {
    // Headless Chrome only lets writeText() through with this flag.
    const permission = descriptor.name === 'clipboard-write' ? { ...descriptor, allowWithoutSanitization: true } : descriptor;
    await send('Browser.setPermission', { permission, setting: state, origin: pageOrigin });
  },
  // WebDriver BiDi's emulation.setLocaleOverride: Intl's default locale, and the languages the browser asks for. A null
  // locale goes back to the browser's own.
  async locale({ locale }) {
    await send('Emulation.setLocaleOverride', {}); // Chrome refuses to replace one override with another.
    if (locale) await send('Emulation.setLocaleOverride', { locale });
    await send('Emulation.setUserAgentOverride', { userAgent: await evaluate('navigator.userAgent'), acceptLanguage: locale ?? browserLanguages });
    localeOverridden = !!locale;
  },
  role: async (id) => (await axNode(id)).role?.value ?? '',
  label: async (id) => (await axNode(id)).name?.value ?? '',
};

async function axNode(id) {
  const { result } = await send('Runtime.evaluate', { expression: `__testdriverTargets.get(${id})` });
  const { nodes } = await send('Accessibility.getPartialAXTree', { objectId: result.objectId, fetchRelatives: false });
  return nodes[0];
}

let onLoad = () => {};
on('Page.loadEventFired', () => onLoad());

on('Runtime.bindingCalled', async ({ name, payload }) => {
  if (name !== '__testdriver') return;
  const { id, command, args } = JSON.parse(payload);
  let error = null;
  let value = null;
  try {
    value = (await commands[command](...args)) ?? null;
  } catch (e) {
    error = e.message;
  }
  try {
    await evaluate(`__testdriverReply(${id}, ${JSON.stringify(error)}, ${JSON.stringify(value)})`);
  } catch {
    // The page has gone, or Chrome has.
  }
});

// The origin of the page that's open, for permissions.
let pageOrigin = '';

// Each file attempt has a generation. A run that timed out keeps going in the background, so it checks its generation
// before it navigates, and stops instead of loading a page under the next file.
let generation = 0;
class Stale extends Error {}

// Opens a page and waits for its load event. Returns an error message if it couldn't be loaded.
async function open(file, query, run) {
  if (run !== generation) throw new Stale('A later file is running.');
  const url = server.urlFor(file, query);
  pageOrigin = new URL(url).origin;
  const loaded = new Promise((resolve) => { onLoad = resolve; });
  const { errorText } = await send('Page.navigate', { url });
  if (errorText) return `${url} didn't load: ${errorText}`;
  await loaded;
  return null;
}

// A reftest passes when its page and the reference its <link rel="match"> names look the same, as wptrunner decides
// it: identical, or within the tolerance of a <meta name="fuzzy"> in the test (not the reference). A <link rel="mismatch">
// passes when they don't. Both are loaded at the same window size and screenshot. A page whose root element has
// class="reftest-wait" is captured once it removes the class. The result has the shape of a harness result with one
// subtest. With --polyfill, the polyfill is put into the test but not the reference.
async function screenshot(path, query, run) {
  const error = await open(path, query, run);
  if (error) throw new Error(error);
  await evaluate(`(async () => {
    await document.fonts.ready;
    const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    while (document.documentElement.classList.contains('reftest-wait')) await frame();
    await frame();
    await frame();
  })()`);
  return (await send('Page.captureScreenshot', { format: 'png' })).data;
}

// <meta name="fuzzy" content="[reference:]maxDifference=a-b;totalPixels=c-d">, also written "a-b;c-d". A single
// number n is the range n-n. Returns [[a, b], [c, d]], or null without one.
function fuzzy(source, reference) {
  for (const [meta] of source.matchAll(/<meta\s[^>]*name=["']?fuzzy["']?[^>]*>/gi)) {
    let content = /content=["']([^"']*)["']/i.exec(meta)?.[1] ?? '';
    const prefix = /^([^:=;]+):/.exec(content);
    if (prefix) {
      if (prefix[1].trim() !== reference) continue;
      content = content.slice(prefix[0].length);
    }
    const ranges = {};
    content.split(';').forEach((part, i) => {
      const [key, value] = part.includes('=') ? part.split('=') : [['maxDifference', 'totalPixels'][i], part];
      const [low, high = low] = value.trim().split('-').map(Number);
      ranges[key.trim()] = [low, high];
    });
    if (ranges.maxDifference && ranges.totalPixels) return [ranges.maxDifference, ranges.totalPixels];
  }
  return null;
}

async function runReftest(file, run) {
  const source = await readFile(join(root, file), 'utf8');
  const link = /<link\s[^>]*rel=["']?(match|mismatch)["']?[^>]*>/i.exec(source);
  const href = link && /href=["']?([^"'\s>]+)/i.exec(link[0])?.[1];
  if (!href) return { status: 1, message: 'The reftest has no <link rel="match"> with an href.', tests: [] };
  const referenceUrl = new URL(href, `http://x/${file}`);
  const reference = decodeURIComponent(referenceUrl.pathname.slice(1));
  if (!await readFile(join(root, reference)).then(() => true, () => false)) {
    return { status: 1, message: `The reference ${href} doesn't exist.`, tests: [] };
  }
  const { maxDifference, pixels } = pixelDifferences(
    await screenshot(file, polyfill ? '?polyfill' : '', run),
    await screenshot(reference, referenceUrl.search + referenceUrl.hash, run));
  const [[minDifference, allowedDifference], [minPixels, allowedPixels]] = fuzzy(source, href) ?? [[0, 0], [0, 0]];
  // As wptrunner: identical images pass only when the lower bounds allow no difference.
  const same = (pixels === 0 && minPixels === 0) || (maxDifference === 0 && minDifference === 0)
    || (maxDifference >= minDifference && maxDifference <= allowedDifference && pixels >= minPixels && pixels <= allowedPixels);
  const mismatch = link[1].toLowerCase() === 'mismatch';
  return {
    status: 0,
    tests: [{
      name: `${mismatch ? "doesn't look like" : 'looks like'} ${href}`,
      status: same !== mismatch ? 0 : 1,
      message: same !== mismatch ? null : same ? 'The screenshots look the same.'
        : `${pixels} pixels differ, by up to ${maxDifference} (allowed: ${minDifference}-${allowedDifference} in ${minPixels}-${allowedPixels} pixels).`,
    }],
  };
}
const isReftest = (file) => reftests.has(file);

const SUBTEST = ['PASS', 'FAIL', 'TIMEOUT', 'NOTRUN', 'PRECONDITION_FAILED'];
const HARNESS = ['OK', 'ERROR', 'TIMEOUT', 'PRECONDITION_FAILED'];
let passed = 0;
let total = 0;
let broken = 0;
let expectedFailures = 0;
let unexpected = 0;

// Expected polyfill failures: { "<proposal>": { "<test file>": ["<subtest name>", …] } }.
const expectations = {};
const failures = {};
const expectationsPath = (proposal) => join(root, proposal, 'polyfill', 'expected-failures.json');
async function expected(proposal) {
  expectations[proposal] ??= polyfill ? JSON.parse(await readFile(expectationsPath(proposal), 'utf8').catch(() => '{}')) : {};
  return expectations[proposal];
}

// Subtests whose result with the polyfill depends on timing in the browser: { "<test file>": ["<subtest name>", …] }
// in a proposal's polyfill/varying-results.json. Either result is accepted, and the subtest is never written to
// expected-failures.json. The polyfill's README says why each one varies.
const varying = {};
async function varies(proposal) {
  varying[proposal] ??= polyfill
    ? JSON.parse(await readFile(join(root, proposal, 'polyfill', 'varying-results.json'), 'utf8').catch(() => '{}')) : {};
  return varying[proposal];
}

// Subtests that pass in a browser without the feature on purpose: { "<test file>": { "<subtest name>": "why" } } in a
// proposal's tests/baseline-passes.json, or null when the proposal has no such list.
const baselines = {};
async function baselinePasses(proposal) {
  if (!(proposal in baselines)) {
    const text = await readFile(join(root, proposal, 'tests', 'baseline-passes.json'), 'utf8').catch(() => null);
    baselines[proposal] = text === null ? null : JSON.parse(text);
  }
  return baselines[proposal];
}
let baselineOffenders = 0;
let baselineWarnings = 0;
// Files whose harness didn't finish OK, which --update-expectations leaves alone.
const unfinished = [];

// Before each file: the previous file's permissions, locale, held keys and buttons, cookies and storage are cleared.
async function reset() {
  await send('Browser.resetPermissions');
  if (localeOverridden) await commands.locale({ locale: null });
  if (pointer.buttons) await mouse('mouseReleased', { clickCount: 1 });
  for (const [name, bit] of Object.entries(MODIFIER_BITS)) {
    if (modifiers & bit) await key('keyUp', Object.keys(KEYS).find((value) => KEYS[value][0] === name));
  }
  modifiers = 0;
  pointer = { x: 0, y: 0, buttons: 0 };
  // The browser refuses fullscreen and pointer lock to a page whose view doesn't have the focus, which the focus
  // emulation below doesn't change. Headless Chrome on Windows doesn't give it the focus.
  await send('Page.bringToFront');
  await send('Network.clearBrowserCookies');
  for (const origin of server.takeOrigins()) await send('Storage.clearDataForOrigin', { origin, storageTypes: 'all' });
}

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Runtime.addBinding', { name: '__testdriver' });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); // Headless pages are otherwise never focused.
  // 800 by 600, the window size wptrunner gives tests.
  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 600, deviceScaleFactor: 1, mobile: false });

  for (const file of selected) {
    // A file whose results aren't the expected ones is run once more, because a few tests depend on timing.
    for (let attempt = 1; attempt <= 2; attempt++) {
      await reset();
      const run = ++generation;
      // The timer is cleared once the file finishes, so it doesn't keep the process alive after the last file.
      let timer;
      const timeout = new Promise((resolve) => {
        timer = setTimeout(() => resolve({ status: 2, message: 'The runner timed out.', tests: [] }), 120_000);
      });
      const runFile = async () => {
        if (isReftest(file)) return runReftest(file, run);
        const error = await open(file, polyfill ? '?polyfill' : '', run);
        if (error) return { status: 1, message: error, tests: [] };
        return evaluate('window.__testResults');
      };
      // A lost connection to Chrome ends the whole run, through chrome.disconnected.
      const results = await Promise.race([
        runFile().catch((error) => {
          if (error instanceof Stale) return new Promise(() => {});
          if (error.message.startsWith('Chrome exited')) throw error;
          return { status: 1, message: error.message, tests: [] };
        }),
        timeout,
        chrome.disconnected,
      ]).finally(() => clearTimeout(timer)) ?? { status: 1, message: 'The harness did not load.', tests: [] };

      const proposal = proposalOfFile(file);
      const name = nameInProposal(file);
      const known = new Set(update ? [] : (await expected(proposal))[name] ?? []);
      const unsteady = new Set((await varies(proposal))[name] ?? []);
      const ok = results.tests.filter((test) => test.status === 0).length;
      const harnessFailed = results.status !== 0;
      const failed = results.tests.filter((test) => test.status !== 0);
      const surprises = [
        ...failed.filter((test) => !known.has(test.name) && !unsteady.has(test.name)),
        ...results.tests.filter((test) => test.status === 0 && known.has(test.name) && !unsteady.has(test.name)),
      ];
      if (attempt === 1 && polyfill && !update && (harnessFailed || surprises.length)) {
        console.log(`retry ${file}`);
        continue;
      }
      if (baseline) {
        const list = await baselinePasses(proposal);
        const listed = new Set(Object.keys(list?.[name] ?? {}));
        const passing = results.tests.filter((test) => test.status === 0);
        const offenders = list ? passing.filter((test) => !listed.has(test.name)) : [];
        const missing = list ? results.tests.filter((test) => test.status !== 0 && listed.has(test.name)) : [];
        const absent = [...listed].filter((subtest) => !results.tests.some((test) => test.name === subtest));
        if (attempt === 1 && (offenders.length || missing.length || harnessFailed)) {
          console.log(`retry ${file}`);
          continue;
        }
        const bad = offenders.length + missing.length + absent.length;
        baselineOffenders += bad;
        passed += passing.length;
        total += results.tests.length;
        if (harnessFailed) broken++;
        const mark = bad || harnessFailed ? 'FAIL' : !list && passing.length ? 'warn' : 'ok  ';
        console.log(`${mark}  ${file}  ${passing.length}/${results.tests.length} pass without the feature`);
        if (harnessFailed) console.log(`        harness ${HARNESS[results.status]}: ${results.message}`);
        for (const test of passing) {
          if (!list) {
            baselineWarnings++;
            console.log(`        WARNING passes without the feature (${proposal} has no tests/baseline-passes.json)  ${test.name}`);
          } else if (listed.has(test.name)) {
            console.log(`        guard, listed in baseline-passes.json  ${test.name}`);
          } else {
            console.log(`        FAIL passes without the feature, and isn't in baseline-passes.json  ${test.name}`);
          }
        }
        for (const test of missing) {
          console.log(`        FAIL listed in baseline-passes.json, but ${SUBTEST[test.status]}  ${test.name}${test.message ? `\n          ${test.message}` : ''}`);
        }
        for (const subtest of absent) console.log(`        FAIL listed in baseline-passes.json, but there is no such subtest  ${subtest}`);
        break;
      }
      passed += ok;
      total += results.tests.length;
      if (harnessFailed) broken++;
      if (harnessFailed) unfinished.push(`${file}  (harness ${HARNESS[results.status] ?? results.status})`);
      expectedFailures += failed.filter((test) => known.has(test.name) || unsteady.has(test.name)).length;
      unexpected += surprises.length;
      const steadyFailures = failed.filter((test) => !unsteady.has(test.name));
      if (steadyFailures.length) (failures[proposal] ??= {})[name] = steadyFailures.map((test) => test.name).sort();
      const mark = harnessFailed || surprises.length ? 'FAIL' : failed.length ? 'xfail' : 'ok  ';
      console.log(`${mark}  ${file}  ${ok}/${results.tests.length}`);
      if (harnessFailed) console.log(`        harness ${HARNESS[results.status]}: ${results.message}`);
      for (const test of failed) {
        const label = unsteady.has(test.name) ? `varies, ${SUBTEST[test.status]} this time`
          : known.has(test.name) ? `expected ${SUBTEST[test.status]}` : SUBTEST[test.status];
        console.log(`        ${label}  ${test.name}${test.message ? `\n          ${test.message}` : ''}`);
      }
      for (const test of surprises.filter((test) => test.status === 0)) console.log(`        UNEXPECTED PASS  ${test.name}`);
      break;
    }
  }
  console.log(`\n${passed}/${total} subtests passed in ${selected.length} files${broken ? `; ${broken} files had harness errors` : ''}.`);
  if (skipped.length) console.log(`Skipped ${skipped.length} manual tests (*-manual.html), which a person runs.`);
  if (baseline) {
    console.log(`Baseline: ${baselineOffenders} results differ from baseline-passes.json` +
      `${baselineWarnings ? `; ${baselineWarnings} passes in proposals without a baseline-passes.json (warnings only)` : ''}.`);
    process.exitCode = baselineOffenders || broken ? 1 : 0;
  } else if (update) {
    // Only the files that ran are rewritten, so a narrowed run keeps the rest of a proposal's list.
    for (const proposal of new Set(selected.map(proposalOfFile))) {
      const list = JSON.parse(await readFile(expectationsPath(proposal), 'utf8').catch(() => '{}'));
      for (const file of selected) {
        const owner = proposalOfFile(file);
        const name = nameInProposal(file);
        if (owner !== proposal || unfinished.some((entry) => entry.startsWith(`${file} `))) continue;
        if (failures[proposal]?.[name]) list[name] = failures[proposal][name];
        else delete list[name];
      }
      const sorted = Object.fromEntries(Object.entries(list).sort(([a], [b]) => a.localeCompare(b)));
      if (Object.keys(sorted).length) await writeFile(expectationsPath(proposal), `${JSON.stringify(sorted, null, 2)}\n`);
      else await rm(expectationsPath(proposal), { force: true });
    }
    console.log('Expected failures updated.');
    if (unfinished.length) {
      console.log(`Not updated, because the harness didn't finish OK:\n${unfinished.map((entry) => `  ${entry}`).join('\n')}`);
    }
    process.exitCode = broken ? 1 : 0;
  } else if (polyfill) {
    console.log(`${expectedFailures} failures were expected; ${unexpected} results were not.`);
    process.exitCode = !unexpected && !broken ? 0 : 1;
  } else {
    process.exitCode = passed === total && !broken ? 0 : 1;
  }
} catch (error) {
  if (!error.message?.startsWith('Chrome exited')) throw error;
  console.error(`\nAborted: ${error.message}`);
  process.exitCode = 1;
} finally {
  await chrome.close();
  await server.close();
}
