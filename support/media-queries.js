// Helpers for the media query tests in this repository. Load after /resources/testharness.js.
'use strict';

// Whether the user agent knows a media condition: true when the condition or its negation matches, and false when
// the condition is unknown, because of an unknown feature or value or a syntax the user agent doesn't parse.
function query_is_known(condition, win = window) {
  return win.matchMedia(`(${condition}), not all and (${condition})`).matches;
}

function query_should_be_known(condition) {
  test(() => assert_true(query_is_known(condition)), `${condition} is known`);
}

// `known` is a condition with the same feature that the user agent must know, so that the test fails, rather than
// passing for the wrong reason, in a user agent that doesn't have the feature.
function query_should_be_unknown(condition, known) {
  test(() => {
    if (typeof known === 'string') assert_true(query_is_known(known), `precondition: ${known} is known`);
    assert_false(query_is_known(condition));
  }, `${condition} is unknown`);
}

// Whether a style rule under the condition applies in a document, as getComputedStyle() reports it.
function rule_matches(condition, doc = document) {
  const style = doc.createElement('style');
  style.textContent = `@media ${condition} { :root { --rule-matches: yes; } }`;
  doc.head.append(style);
  try {
    return doc.defaultView.getComputedStyle(doc.documentElement).getPropertyValue('--rule-matches').trim() === 'yes';
  } finally {
    style.remove();
  }
}

// Tests the syntax and the basic evaluation of a discrete media feature. `falsy` is the value that is false in a
// boolean context, or null if the feature is always true there. `several` is true if more than one value can match.
function test_discrete_feature(name, values, { falsy = null, several = false } = {}) {
  for (const value of values) query_should_be_known(`(${name}: ${value})`);
  query_should_be_known(`(${name})`);
  query_should_be_known(`(${name}: ${values[0].toUpperCase()})`);

  const known = `(${name}: ${values[0]})`;
  query_should_be_unknown(`(${name}: no-such-value)`, known);
  query_should_be_unknown(`(${name}: 0)`, known);
  query_should_be_unknown(`(${name}: "${values[0]}")`, known);
  query_should_be_unknown(`(${name}: ${values[0]} ${values[0]})`, known);
  query_should_be_unknown(`(min-${name}: ${values[0]})`, known);
  query_should_be_unknown(`(max-${name}: ${values[0]})`, known);
  query_should_be_unknown(`not (${name}: no-such-value)`, known);

  test(() => {
    const matching = values.filter((value) => matchMedia(`(${name}: ${value})`).matches);
    if (several) assert_greater_than_equal(matching.length, 1, 'no value matches');
    else assert_equals(matching.length, 1, `matching: ${matching}`);
  }, several ? `at least one value of ${name} matches` : `exactly one value of ${name} matches`);

  test(() => {
    const expected = falsy === null || !matchMedia(`(${name}: ${falsy})`).matches;
    assert_equals(matchMedia(`(${name})`).matches, expected);
  }, falsy === null ? `(${name}) is always true` : `(${name}) is false only when the value is ${falsy}`);

  test(() => {
    assert_true(query_is_known(known), `precondition: ${known} is known`);
    for (const value of values) {
      assert_equals(rule_matches(`(${name}: ${value})`), matchMedia(`(${name}: ${value})`).matches, value);
    }
    assert_equals(rule_matches(`(${name})`), matchMedia(`(${name})`).matches, 'boolean context');
  }, `style rules and matchMedia() agree about ${name}`);
}

// Adds an iframe with the given attributes and srcdoc, and resolves with it once it has loaded.
function add_frame(t, attributes, srcdoc = '<!doctype html><title>frame</title><p id=probe>probe</p>') {
  return new Promise((resolve) => {
    const frame = document.createElement('iframe');
    for (const [key, value] of Object.entries(attributes)) frame.setAttribute(key, value);
    frame.srcdoc = srcdoc;
    frame.onload = () => resolve(frame);
    document.body.append(frame);
    t.add_cleanup(() => frame.remove());
  });
}
