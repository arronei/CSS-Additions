// The web server for run-tests.mjs: a small stand-in for web-platform-tests' wptserve, with as much of it as this
// repository's tests use. It serves the repository as WPT would serve it at its root, over HTTP and HTTPS, and:
//
// - serves the pinned WPT files in resources/wpt/ at their WPT paths, such as /common/get-host-info.sub.js, for any
//   path that isn't in the repository;
// - fills in the {{host}}, {{domains[…]}}, {{hosts[alt][…]}} and {{ports[…][…]}} templates of a *.sub.* file;
// - sends the headers in a file's <name>.headers file with it;
// - answers external-queries/tests/support/answer.py itself, as the Python handler would (see answerPy below). Any
//   other *.py handler gets a 501 that says it needs wptserve;
// - with ?polyfill on a reftest, puts the proposal's polyfill scripts at the start of the page (harness tests get
//   them from resources/testharnessreport.js instead).
//
// Every host name gets the same files. run-tests.mjs points web-platform.test, its subdomains and
// not-web-platform.test at 127.0.0.1 in Chrome, as `wpt make-hosts-file` does for a WPT checkout.
import { createServer } from 'node:http';
import { createServer as createSecureServer } from 'node:https';
import { readFile } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';
import { makeCertificate } from './certificate.mjs';

export const HOST = 'web-platform.test';
export const ALT_HOST = 'not-web-platform.test';

const TYPES = {
  '.html': 'text/html', '.htm': 'text/html', '.xhtml': 'application/xhtml+xml', '.svg': 'image/svg+xml',
  '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.txt': 'text/plain',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2',
};

// The scripts a proposal's polyfill/test.html loads, which are its polyfill (and any polyfill it builds on), as
// root-relative paths. resources/testharnessreport.js works out the same list in the page.
export async function polyfillScripts(root, proposal) {
  const page = await readFile(join(root, proposal, 'polyfill', 'test.html'), 'utf8').catch(() => '');
  const base = new URL(`http://x/${proposal}/polyfill/test.html`);
  return [...page.matchAll(/<script\b[^>]*\bsrc=["']?([^"'\s>]+)/gi)].map((match) => new URL(match[1], base).pathname);
}

// The proposal folder of a test path such as /system-media-queries/keyboard/tests/x.html: the folder above tests/.
export function proposalOf(path) {
  const parts = path.replace(/^\//, '').split('/');
  return parts.slice(0, parts.lastIndexOf('tests')).join('/');
}

// What answer.py records, by token: wptserve's stash.
const stash = new Map();

// external-queries/tests/support/answer.py, in JavaScript. Its docstring lists the options.
async function answerPy(url, request) {
  // The query as sent, not as URL parsing re-encodes it.
  const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?') + 1) : '';
  const args = Object.fromEntries(new URLSearchParams(query));
  if ('read' in args) {
    return [200, { 'content-type': 'application/json', 'cache-control': 'no-store' }, JSON.stringify(stash.get(args.read) ?? [])];
  }
  if ('token' in args) {
    // The param value as sent, before decoding, so that tests can check how it was encoded.
    const raw = query.split('&').find((part) => part.startsWith('param='))?.slice('param='.length) ?? null;
    const header = (name) => request.headers[name] ?? '';
    stash.set(args.token, [...(stash.get(args.token) ?? []),
      { param: raw, accept: header('accept'), referer: header('referer'), cookie: header('cookie') }]);
  }
  if ('delay' in args) await new Promise((done) => setTimeout(done, Number.parseInt(args.delay, 10)).unref());
  const headers = { 'content-type': args.type ?? 'application/external-query+json', 'cache-control': 'no-store' };
  if (args.cors !== 'none') headers['access-control-allow-origin'] = '*';
  const result = 'yes' in args ? args.param === args.yes : true;
  return [Number.parseInt(args.status ?? '200', 10), headers, args.body ?? JSON.stringify({ result })];
}
const HANDLERS = { 'external-queries/tests/support/answer.py': answerPy };

// <name>.headers: one "Name: value" per line. A name given more than once is sent once for each value.
function parseHeaders(text) {
  const headers = {};
  for (const line of text.split(/\r?\n/).filter((line) => line.includes(':'))) {
    const name = line.slice(0, line.indexOf(':')).trim().toLowerCase();
    const value = line.slice(line.indexOf(':') + 1).trim();
    headers[name] = Object.hasOwn(headers, name) ? [headers[name]].flat().concat(value) : value;
  }
  return headers;
}

// The host names run-tests.mjs points at this server: web-platform.test, not-web-platform.test and their
// subdomains. Any other Host header is refused.
const KNOWN_HOST = /^(?:[^.:/]+\.)?(?:not-)?web-platform\.test(?::\d+)?$/i;

export async function startServer(root) {
  const wpt = join(root, 'resources', 'wpt');
  const servers = { http: [], https: [] };
  const ports = { http: [], https: [] };
  // The origins requests came to since takeOrigins() was last called, so the runner can clear their storage.
  const origins = new Set();
  // WPT's port names, for {{ports[…][…]}}; there are no WebSocket or WebTransport servers.
  const PORT_NAMES = { http: 'http', 'http-private': 'http', 'http-public': 'http', https: 'https',
    'https-private': 'https', 'https-public': 'https', h2: 'https' };

  function substitute(text) {
    return text.replace(/\{\{([^}]+)\}\}/g, (whole, expression) => {
      if (expression === 'host') return HOST;
      let match = /^domains\[([^\]]*)\]$/.exec(expression);
      if (match) return match[1] ? `${match[1]}.${HOST}` : HOST;
      match = /^hosts\[(alt)?\]\[([^\]]*)\]$/.exec(expression);
      if (match) return `${match[2] ? `${match[2]}.` : ''}${match[1] ? ALT_HOST : HOST}`;
      match = /^ports\[([^\]]+)\]\[(\d+)\]$/.exec(expression);
      if (match && Object.hasOwn(PORT_NAMES, match[1])) {
        const list = ports[PORT_NAMES[match[1]]];
        if (Number(match[2]) < list.length) return String(list[Number(match[2])]);
      }
      throw new Error(`This server can't fill in ${whole}.`);
    });
  }

  async function handle(request, response) {
    try {
      if (!KNOWN_HOST.test(request.headers.host ?? '')) {
        response.writeHead(400, { 'content-type': 'text/plain' }).end('Unknown host.');
        return;
      }
      origins.add(`${request.socket.encrypted ? 'https' : 'http'}://${request.headers.host.toLowerCase()}`);
      const url = new URL(request.url, 'http://localhost');
      let path;
      try {
        path = decodeURIComponent(url.pathname);
      } catch {
        response.writeHead(400, { 'content-type': 'text/plain' }).end('Bad path.');
        return;
      }
      // Without empty segments or a trailing slash, which the file system would ignore, so a.py/ is a.py.
      path = path.split('/').filter(Boolean).join('/');
      // Nothing under a dot folder or file, such as .git, and no backslashes, which Windows reads as separators.
      if (path.split('/').some((segment) => segment.startsWith('.')) || path.includes('\\')) {
        response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
        return;
      }
      const handler = Object.hasOwn(HANDLERS, path) ? HANDLERS[path] : null;
      if (handler) {
        const [status, headers, body] = await handler(url, request);
        response.writeHead(status, headers).end(body);
        return;
      }
      if (path.endsWith('.py')) {
        response.writeHead(501, { 'content-type': 'text/plain' }).end(`${path} is a wptserve handler; it needs a WPT checkout.`);
        return;
      }
      // The repository first, then the pinned WPT files.
      let file = resolve(root, path);
      let body = file.startsWith(resolve(root) + sep) ? await readFile(file).catch(() => null) : null;
      if (!body) {
        file = resolve(wpt, path);
        body = file.startsWith(wpt + sep) ? await readFile(file).catch(() => null) : null;
      }
      if (!body) {
        response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
        return;
      }
      const headers = { 'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream', 'cache-control': 'no-store' };
      if (/\.sub\.[^/]+$/.test(file)) body = Buffer.from(substitute(body.toString('utf8')));
      // As in wptserve: a .sub.headers file, whose {{…}} is filled in, is used instead of a .headers file.
      const templated = await readFile(`${file}.sub.headers`, 'utf8').catch(() => null);
      Object.assign(headers, parseHeaders(templated === null ? await readFile(`${file}.headers`, 'utf8').catch(() => '') : substitute(templated)));
      // A reftest loads no harness, so with ?polyfill the polyfill goes at the start of the page here. A second
      // doctype is ignored, so the page stays in standards mode.
      const rel = relative(root, file).split(sep).join('/');
      if (url.searchParams.has('polyfill') && /\/tests\/[^/]+\.html?$/.test(`/${rel}`) && !/-ref(\.[^/]+)*\.html?$/.test(rel)
          && !/<script[^>]+\/resources\/testharness\.js/.test(body.toString('utf8'))) {
        const scripts = await polyfillScripts(root, proposalOf(rel));
        body = Buffer.from(`<!doctype html>${scripts.map((src) => `<script src="${src}"></script>`).join('')}${body}`);
      }
      response.writeHead(200, headers).end(body);
    } catch (error) {
      response.writeHead(500, { 'content-type': 'text/plain' }).end(`Server error: ${error?.message ?? error}`);
    }
  }

  const tls = makeCertificate(HOST);
  for (const scheme of ['http', 'https']) {
    for (let i = 0; i < 2; i++) {
      const server = scheme === 'http' ? createServer(handle) : createSecureServer(tls, handle);
      await new Promise((done) => server.listen(0, '127.0.0.1', done));
      servers[scheme].push(server);
      ports[scheme].push(server.address().port);
    }
  }
  return {
    ports,
    takeOrigins() {
      const taken = [...origins];
      origins.clear();
      return taken;
    },
    // The address a test is loaded from: over HTTPS when its name has .https., as in WPT.
    urlFor: (path, query = '') => `${/\.https\./.test(path) ? 'https' : 'http'}://${HOST}:${(/\.https\./.test(path) ? ports.https : ports.http)[0]}/${path}${query}`,
    // Chrome's --host-resolver-rules for every host name the tests use.
    hostRules: [HOST, `*.${HOST}`, ALT_HOST, `*.${ALT_HOST}`].map((host) => `MAP ${host} 127.0.0.1`).join(','),
    close: () => Promise.all([...servers.http, ...servers.https].map((server) => new Promise((done) => {
      server.closeAllConnections?.();
      server.close(done);
    }))),
  };
}
