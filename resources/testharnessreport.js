// Stand-in for web-platform-tests' /resources/testharnessreport.js, the hook where a test runner collects results.
// In WPT, the runner's own file is served at this path instead.
//
// With ?polyfill in the URL, it loads the proposal's polyfill before the test runs: the scripts that the proposal's
// polyfill/test.html loads, so a polyfill that builds on another one (such as astronomy-holiday-media-queries on
// date-media-queries) gets both. It also hands the results to tools/run-tests.mjs.
if (new URLSearchParams(location.search).has('polyfill')) {
  // The test is somewhere under <proposal>/tests/, and the proposal can be nested, as in
  // system-media-queries/keyboard/, so the proposal is everything above the last tests/ folder.
  const parts = location.pathname.split('/');
  const at = parts.lastIndexOf('tests');
  const page = new URL(`${parts.slice(0, at).join('/')}/polyfill/test.html`, location.href);
  const request = new XMLHttpRequest();
  request.open('GET', page, false); // Synchronous, so the polyfill is in place before the rest of the test loads.
  request.send();
  const scripts = [...new DOMParser().parseFromString(request.responseText, 'text/html').querySelectorAll('script[src]')]
    .map((script) => new URL(script.getAttribute('src'), page).pathname);
  if (request.status !== 200 || !scripts.length) throw new Error(`No polyfill scripts found in ${page.pathname}.`);
  // The polyfill gets this script's nonce, so a test with a Content Security Policy can still load it.
  const nonce = document.currentScript?.nonce ? ` nonce="${document.currentScript.nonce}"` : '';
  document.write(scripts.map((src) => `<script src="${src}"${nonce}><\/script>`).join(''));
}

window.__testResults = new Promise((resolve) => add_completion_callback((tests, status) => resolve({
  status: status.status,
  message: status.message,
  tests: tests.map(({ name, status, message }) => ({ name, status, message })),
})));
