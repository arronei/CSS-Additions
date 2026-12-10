// Regenerates spec/images/*.png from polyfill/demo.html.
//
// Usage, from the scroll-sync folder:  node spec/screenshots.mjs
//
// Needs Node 22 or later, for the built-in WebSocket, and Chrome or Edge. Set CHROME to the browser's path if it
// isn't in a standard location. Each image is one of the demo's examples, at 2x, in the light color scheme, with
// scrollbars shown so that their thumbs show the panes' positions. The script scrolls one pane in each example and
// lets the polyfill move the others before it takes the picture. It prints each image's CSS size, which is what the
// width and height attributes in index.bs should be.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const page = new URL('../polyfill/demo.html', import.meta.url).href;
const out = fileURLToPath(new URL('images/', import.meta.url));
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// What to scroll in each shot, and which elements to frame. The polyfill moves the rest of each group at the next
// frame. `toLine` scrolls a code pane so that the given line is at the top.
const SHOTS = {
  // The first diff's After pane, so that line 14 is at the top and line 18, which changed, is in view.
  diff: `const [pair] = document.querySelectorAll('.diff');
    toLine(pair.querySelectorAll('pre')[1], 14);
    return [pair];`,
  // The first file's After pane, to line 14, which changed. The second file's diff uses the same name, and stays.
  scope: `const files = document.querySelectorAll('.file-diff');
    toLine(files[0].querySelectorAll('pre')[1], 14);
    return [...files];`,
  // The source, halfway down.
  doc: `const source = document.querySelector('.doc textarea');
    source.scrollTop = (source.scrollHeight - source.clientHeight) / 2;
    return [document.querySelector('.doc')];`,
  // The cells, so that April is the first column and R5 the first row.
  sheet: `const cells = document.querySelector('.sheet .cells');
    const cell = cells.querySelector('tr:nth-child(5) td:nth-child(4)');
    cells.scrollTo(cell.offsetLeft, cell.offsetTop);
    return [document.querySelector('.sheet')];`,
};

const browserPath = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((candidate) => candidate && existsSync(candidate));
if (!browserPath) throw new Error('Chrome not found. Set CHROME to its path.');

const port = 9339;
const profile = mkdtempSync(join(tmpdir(), 'chrome-'));
const browser = spawn(browserPath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank']);

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    target = (await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).catch(() => [])).find((t) => t.type === 'page');
  }
  if (!target) throw new Error('Chrome did not start.');

  // A minimal DevTools protocol client.
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener('open', resolve));
  let lastId = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const { id, result, error } = JSON.parse(event.data);
    pending.get(id)?.(error, result);
    pending.delete(id);
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++lastId, (error, result) => (error ? reject(new Error(`${method}: ${error.message}`)) : resolve(result)));
    socket.send(JSON.stringify({ id: lastId, method, params }));
  });

  // 672px wide, so the page's content is 40rem and the diff's panes are side by side.
  await send('Emulation.setDeviceMetricsOverride', { width: 672, height: 3000, deviceScaleFactor: 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.enable');
  await send('Page.navigate', { url: page });
  await sleep(1500);

  const sizes = {};
  for (const [name, scroll] of Object.entries(SHOTS)) {
    const { result } = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
      // Hide the headings, notes, and CSS around the examples, so the margin around each shot is blank.
      document.body.classList.add('shooting');
      document.head.insertAdjacentHTML('beforeend', '<style>.shooting > :is(h1, h2, p, .css) { visibility: hidden; }</style>');
      const toLine = (pre, line) => {
        const { lineHeight, paddingTop } = getComputedStyle(pre);
        pre.scrollTop = (line - 1) * parseFloat(lineHeight) + parseFloat(paddingTop);
      };
      const elements = (() => { ${scroll} })();
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const rects = elements.map((element) => element.getBoundingClientRect());
      const x = Math.min(...rects.map((r) => r.left)) - 16;
      const y = Math.min(...rects.map((r) => r.top)) - 16;
      return { x, y, width: Math.max(...rects.map((r) => r.right)) + 16 - x, height: Math.max(...rects.map((r) => r.bottom)) + 16 - y };
    })()` });
    const clip = result.value;
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } });
    writeFileSync(join(out, `${name}.png`), Buffer.from(data, 'base64'));
    sizes[name] = `${Math.round(clip.width)}x${Math.round(clip.height)}`;
  }

  console.log(`Wrote ${Object.keys(sizes).length} images to ${out}`);
  console.table(sizes);
  socket.close();
} finally {
  browser.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
