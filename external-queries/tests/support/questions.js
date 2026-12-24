// More helpers for the external queries tests. Load after helpers.js.
'use strict';

// The ExternalQuery for a question. It gives a style sheet that was just added a task's time to be seen, so that these
// tests check answers and not when get() first knows a name, which external-query-set.https.html checks.
async function question(name, values = [], doc = document) {
  assert_true('externalQueries' in doc, 'precondition: document.externalQueries exists');
  await new Promise((resolve) => setTimeout(resolve));
  const query = doc.externalQueries.get(name, ...values);
  assert_not_equals(query, null, `precondition: ${name} is declared`);
  query.answered.catch(() => {}); // The spec doesn't say whether an error that nobody looks at is reported as an unhandled rejection.
  return query;
}

// Waits for a question's first answer, an error, or its being abandoned, and then for that to reach style. Resolves with
// the ExternalQuery. Rejects if nothing happens in `within` ms, so that one question can't hang the whole file.
async function outcome(t, name, values = [], { doc = document, within = 8000 } = {}) {
  const query = await question(name, values, doc);
  await Promise.race([
    query.answered.then(() => {}, () => {}),
    new Promise((_, reject) => t.step_timeout(() => reject(new Error(`${name}(${values.join(', ')}) was still ${query.status} after ${within} ms`)), within)),
  ]);
  await frames();
  return query;
}

// "true", "false", "abandoned", or "error: <kind>".
const result_of = (query) => (query.status === 'error' ? `error: ${query.error}` : query.status);

// Asserts what a question ends with.
async function assert_outcome(t, name, values, expected, description, options) {
  assert_equals(result_of(await outcome(t, name, values, options)), expected, description);
}

// Polls until a condition is true. Fails at once in a browser without the feature, where nothing would come of waiting.
async function until(t, condition, description, within = 8000) {
  assert_true('externalQueries' in document, 'precondition: document.externalQueries exists');
  const end = performance.now() + within;
  while (!condition()) {
    if (performance.now() > end) assert_unreached(`waited ${within} ms: ${description}`);
    await wait(t, 20);
  }
}

// A same-origin frame with the given content, removed when the test ends. Relative URLs in it are relative to this page.
async function make_frame(t, content, { sandbox, csp } = {}) {
  const frame = document.createElement('iframe');
  if (sandbox !== undefined) frame.sandbox = sandbox;
  const policy = csp ? `<meta http-equiv="Content-Security-Policy" content="${csp.replaceAll('"', '&quot;')}">` : '';
  frame.srcdoc = `<!doctype html>${policy}<base href="${location.href}">${content}<p id="probe"></p>`;
  await new Promise((resolve) => { frame.onload = resolve; document.body.append(frame); });
  t.add_cleanup(() => frame.remove());
  return frame.contentDocument;
}

const probe_in = (doc, property) => probe(property, doc.getElementById('probe'));
