// Helpers for the external queries tests. Load after /resources/testharness.js.
'use strict';

// Adds a <style> element, removed when the test ends.
function add_style(t, text, parent = document.head) {
  const style = document.createElement('style');
  style.textContent = text;
  parent.append(style);
  t.add_cleanup(() => style.remove());
  return style;
}

// A URL for support/answer.py with the given options and a new token, on this origin or another.
function answer_url(options = {}, origin = location.origin) {
  const url = new URL('support/answer.py', location.href);
  const target = new URL(origin);
  url.protocol = target.protocol;
  url.host = target.host;
  // crypto.randomUUID() needs a secure context, and insecure-context.html isn't one.
  const uuid = crypto.randomUUID?.() ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g,
    (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
  url.searchParams.set('token', uuid);
  for (const [key, value] of Object.entries(options)) url.searchParams.set(key, value);
  return url.href;
}

// The requests that answer.py has recorded for a URL made by answer_url().
async function requests_for(url) {
  const token = new URL(url).searchParams.get('token');
  const response = await fetch(new URL(`support/answer.py?read=${token}`, location.href));
  return response.json();
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const wait = (t, ms) => new Promise((resolve) => t.step_timeout(resolve, ms));

// Waits until a question has answered or failed, and for the answer to reach style. Resolves with the question.
async function settled(name, ...values) {
  const query = document.externalQueries.get(name, ...values);
  assert_not_equals(query, null, `${name} should be declared`);
  await query.answered.catch(() => {});
  await frames();
  return query;
}

// The value of a custom property on #probe, or on another element.
function probe(property, element = document.getElementById('probe')) {
  return getComputedStyle(element).getPropertyValue(property).trim();
}
