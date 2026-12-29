#!/usr/bin/env node
// Runs the polyfills' self-checking test pages in headless Chrome and reports their results.
//
//   node tools/run-polyfill-tests.mjs [path ...]
//
// With no paths, every <proposal>/polyfill/test.html in the repository runs. A path can be a test page or a folder
// to search. Set CHROME to the browser to run, and CHROME_ARGS to extra arguments for it, separated by spaces.
// The exit code is 0 when every check on every page passes.
//
// Each test page writes one line per check to its <pre id="log">, "PASS name" or "FAIL name: reason", and then a
// last line, "N of M passed". That last line is how this script knows a page has finished.
//
// Needs Node 22 or later, for its built-in WebSocket. Uses no packages.

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const PAGE_TIMEOUT = 60_000;
const SUMMARY = /^(\d+) of (\d+) passed$/m;
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.txt': 'text/plain',
};

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function findPages(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) findPages(path, found);
    else if (entry.name === 'test.html' && dir.endsWith(`${sep}polyfill`)) found.push(path);
  }
  return found;
}

function pagesFrom(args) {
  if (!args.length) {
    // Archived proposals aren't maintained, so their pages run only when they're named.
    const archived = JSON.parse(readFileSync(join(root, '_data/archived.json'), 'utf8')).map((proposal) => proposal.folder);
    return findPages(root).filter((page) => !archived.includes(relative(root, page).split(sep)[0])).sort();
  }
  const pages = [];
  for (const arg of args) {
    const path = resolve(arg);
    if (!existsSync(path)) throw new Error(`No such file or folder: ${arg}`);
    if (statSync(path).isDirectory()) pages.push(...findPages(path).sort());
    else pages.push(path);
  }
  return pages;
}

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const candidates = [
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];
  const found = candidates.find(existsSync);
  if (!found) throw new Error('Chrome was not found. Set CHROME to the path of a Chrome or Chromium binary.');
  return found;
}

// Serves the repository, so pages load their scripts and style sheets as they would from a web server.
function serve() {
  const server = createServer((request, response) => {
    const path = resolve(root, `.${decodeURIComponent(new URL(request.url, 'http://localhost').pathname)}`);
    if (path !== root && !path.startsWith(root + sep)) return response.writeHead(403).end();
    let body;
    try {
      body = readFileSync(statSync(path).isDirectory() ? join(path, 'index.html') : path);
    } catch {
      return response.writeHead(404).end();
    }
    response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
  });
  return new Promise((done) => server.listen(0, '127.0.0.1', () => done(server)));
}

async function launch() {
  const profile = mkdtempSync(join(tmpdir(), 'css-additions-tests-'));
  const extra = (process.env.CHROME_ARGS ?? '').split(/\s+/).filter(Boolean);
  const chrome = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--no-default-browser-check', '--window-size=1024,768',
    // A computer with a mouse, (pointer: fine) and (hover: hover), whatever the machine running the tests has.
    '--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2',
    ...extra, 'about:blank',
  ], { stdio: 'ignore' });
  const exited = new Promise((done) => chrome.once('exit', done));
  const portFile = join(profile, 'DevToolsActivePort');
  for (let waited = 0; !existsSync(portFile); waited += 100) {
    if (chrome.exitCode !== null) throw new Error('Chrome exited before it was ready.');
    if (waited > 30_000) throw new Error('Chrome did not start within 30 seconds.');
    await sleep(100);
  }
  await sleep(100); // The file is written in two steps.
  const port = readFileSync(portFile, 'utf8').split('\n')[0];
  const close = async () => {
    chrome.kill();
    await exited;
    // Chrome's helper processes can still be writing for a moment, so removing the profile is tried a few times,
    // and a profile that is left behind in the temporary folder is not a failure.
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch {}
  };
  return { port, close };
}

// One page: open it in a new tab, wait for its last line, and read the log.
async function runPage(port, url) {
  const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done, failed) => {
    socket.addEventListener('open', done, { once: true });
    socket.addEventListener('error', () => failed(new Error('Could not connect to the tab.')), { once: true });
  });
  const waiting = new Map();
  const errors = [];
  let nextId = 0;
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      waiting.get(message.id)?.(message);
      waiting.delete(message.id);
    } else if (message.method === 'Runtime.exceptionThrown') {
      const details = message.params.exceptionDetails;
      errors.push(details.exception?.description?.split('\n')[0] ?? details.text);
    }
  });
  const send = (method, params = {}) => new Promise((done) => {
    waiting.set(++nextId, done);
    socket.send(JSON.stringify({ id: nextId, method, params }));
  });
  try {
    await send('Runtime.enable');
    await send('Page.enable');
    // Every page runs as the focused window, although several tabs are open.
    await send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await send('Page.navigate', { url });
    let log = '';
    for (const start = Date.now(); Date.now() - start < PAGE_TIMEOUT; await sleep(100)) {
      const reply = await send('Runtime.evaluate', {
        expression: 'document.getElementById("log")?.textContent ?? ""', returnByValue: true,
      });
      log = reply.result?.result?.value ?? '';
      if (SUMMARY.test(log)) return { log, errors, finished: true };
    }
    return { log, errors, finished: false };
  } finally {
    socket.close();
    await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`).catch(() => {});
  }
}

const pages = pagesFrom(process.argv.slice(2));
if (!pages.length) {
  console.error('No test pages found.');
  process.exit(1);
}
const server = await serve();
const browser = await launch();
let passed = 0;
let total = 0;
let badPages = 0;
try {
  for (const page of pages) {
    const name = relative(root, page).split(sep).join('/');
    const { log, errors, finished } = await runPage(browser.port, `http://127.0.0.1:${server.address().port}/${name}`);
    const failures = log.split('\n').filter((line) => line.startsWith('FAIL'));
    const summary = SUMMARY.exec(log);
    const count = summary ? Number(summary[2]) : failures.length + log.split('\n').filter((l) => l.startsWith('PASS')).length;
    const ok = summary ? Number(summary[1]) : count - failures.length;
    passed += ok;
    total += count;
    const good = finished && ok === count && count > 0;
    if (!good) badPages++;
    console.log(`${good ? 'ok  ' : 'FAIL'} ${name}: ${finished ? `${ok} of ${count} passed` : 'did not finish'}`);
    for (const line of failures) console.log(`       ${line}`);
    if (!good) for (const error of errors) console.log(`       page error: ${error}`);
  }
} finally {
  await browser.close();
  server.close();
}
console.log(`\n${passed} of ${total} checks passed on ${pages.length} ${pages.length === 1 ? "page" : "pages"}.${badPages ? ` Pages with failures: ${badPages}.` : ''}`);
process.exit(badPages ? 1 : 0);
