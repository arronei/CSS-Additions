// Starts headless Chrome and returns a minimal DevTools protocol client for its page. Shared by the scripts in
// this folder.
//
// Needs Node 22 or later (for the built-in WebSocket) and Chrome. Set CHROME to the browser's path if it isn't
// in a standard location.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// `port` 0 lets Chrome pick a free debugging port, read back from its DevToolsActivePort file.
// Scrollbars are hidden unless `scrollbars` is true, so screenshots don't depend on the platform's scrollbars.
// `flags` adds the caller's own switches, before CHROME_ARGS.
export async function launchChrome(port = 0, { scrollbars = false, flags: extra = [] } = {}) {
  const path = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].find((candidate) => candidate && existsSync(candidate));
  if (!path) throw new Error('Chrome not found. Set CHROME to its path.');

  const profile = mkdtempSync(join(tmpdir(), 'chrome-'));
  const flags = ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, ...extra];
  // CHROME_ARGS adds switches, such as --enable-blink-features=HighlightAttribute to turn on a patched feature.
  flags.push(...(process.env.CHROME_ARGS ?? '').split(' ').filter(Boolean));
  if (!scrollbars) flags.push('--hide-scrollbars');
  const browser = spawn(path, [...flags, 'about:blank'], { stdio: 'ignore' });
  const exited = new Promise((resolve) => {
    browser.once('exit', resolve);
    browser.once('error', resolve);
  });
  let closing = false;
  async function close() {
    closing = true;
    if (browser.exitCode === null && browser.signalCode === null) browser.kill();
    // Up to 10 seconds; the timer doesn't keep the process alive once Chrome has gone.
    await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 10_000).unref())]);
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // A file Chrome still holds; the folder is in the temporary directory anyway.
    }
  }

  let target;
  // Up to 30 seconds: the port may not be open yet, and once it is, the first page may not be listed yet.
  for (let i = 0; i < 150 && !target && browser.exitCode === null; i++) {
    try {
      const activePort = port || Number(readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]);
      target = (await (await fetch(`http://127.0.0.1:${activePort}/json`)).json()).find((t) => t.type === 'page');
    } catch {
      // Not listening yet.
    }
    if (!target) await sleep(200);
  }
  if (!target) {
    await close();
    throw new Error('Chrome did not start.');
  }

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', () => reject(new Error('Could not connect to Chrome.')), { once: true });
  }).catch(async (error) => {
    await close();
    throw error;
  });
  let lastId = 0;
  const pending = new Map();
  const listeners = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method) listeners.get(message.method)?.forEach((listener) => listener(message.params));
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  });

  // Once the connection is lost, every pending and later send() is rejected, and `disconnected` rejects, so a
  // caller waiting on something else (a load event) can stop too.
  let lost = null;
  let onLost;
  const disconnected = new Promise((resolve, reject) => { onLost = reject; });
  disconnected.catch(() => {}); // Rejected only if someone is listening; not an unhandled rejection.
  function disconnect() {
    if (lost) return;
    lost = new Error(closing ? 'The connection to Chrome was closed.' : 'Chrome exited, or its connection was lost.');
    for (const reply of pending.values()) reply({ lost });
    pending.clear();
    onLost(lost);
  }
  socket.addEventListener('close', disconnect);
  socket.addEventListener('error', disconnect);
  exited.then(disconnect);

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    if (lost) {
      reject(lost);
      return;
    }
    const id = ++lastId;
    pending.set(id, (message) => (message.lost ? reject(message.lost)
      : message.error ? reject(new Error(`${method}: ${message.error.message}`)) : resolve(message.result)));
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const on = (method, listener) => listeners.set(method, [...(listeners.get(method) ?? []), listener]);

  return {
    send,
    evaluate,
    on,
    disconnected,
    async close() {
      closing = true;
      socket.close();
      await close();
    },
  };
}
