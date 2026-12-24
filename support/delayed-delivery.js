// Checks delayed change delivery for a media condition, on a *-manual.html page: a person changes the setting, and this
// script watches when the change arrives in five documents, the page and four frames of other origins.
// https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions
//
//   watch_delayed_delivery({ condition: '(connection: metered)', on: 'metered', off: 'unmetered', maxDelay: 60, minInterval: 600 })
//
// condition: true for one of the feature's two values; on and off: the names of the values where it is true and false.
// maxDelay and minInterval: the feature's maximum delay and minimum interval, in seconds.
// allow: optional, the frames' allow attribute, for a feature that a permissions policy restricts in frames.
//
// The page needs elements with the ids checks (a <ul>), log, pass, fail, result, and frames, which must stay in view, and
// a button with the id changed, for "I changed it back". A button with the id again is for the optional extra round. The
// script loads nothing else, so a page also works from a local copy of the repository. The page's steps:
//   1. The page starts with the off value. Hide it, change the setting, wait 10 seconds, and show it.
//   2. Change the setting back, press the first button before the minimum interval is over, and keep the page visible for
//      the minimum interval and the maximum delay.
//   Optional: change the setting again, press the second button, hide the page and show it within the minimum interval,
//   and keep it visible as long as in step 2.
'use strict';

// Runs in each document, and reports to the page:
//   { type: 'ready', value }                      the value at the start;
//   { type: 'delivered', value, shown, hidden }   the value changed; shown: in the task that fires visibilitychange;
//   { type: 'confirmed', event, rule }            whether that delivery fired a change event, and style rules followed;
//   { type: 'hidden' }, { type: 'shown', delivered }.
// Each has the time, on a clock that all five documents share.
function observe_delivery(condition, report) {
  const list = matchMedia(condition);
  const read = () => matchMedia(condition).matches;
  const time = () => performance.timeOrigin + performance.now();
  const style = document.createElement('style');
  style.textContent = `@media ${condition} { :root { --delayed-delivery: yes; } }`;
  document.head.append(style);
  const rule = () => getComputedStyle(document.documentElement).getPropertyValue('--delayed-delivery').trim() === 'yes';
  let value = read();
  let delivery = null; // The last one: { value, event }.
  let differs = 0; // How many looks in a row found that the style rule disagrees with matchMedia().
  // True from the time the document is hidden to the end of the task that fires visibilitychange when it is shown.
  let away = document.visibilityState === 'hidden';
  let arrived = false; // Whether a value came with showing the document.

  const look = () => {
    if (read() !== value) {
      value = !value;
      const hidden = document.visibilityState === 'hidden';
      if (away && !hidden) arrived = true;
      const mine = delivery = { value, event: false };
      report({ type: 'delivered', value, shown: away && !hidden, hidden, time: time() });
      // The event can come a rendering update later. A document that isn't rendered waits here instead of failing.
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
        if (delivery === mine) report({ type: 'confirmed', event: mine.event, rule: rule() === value, time: time() });
      }, 1000)));
    }
    differs = rule() === value ? 0 : differs + 1;
    if (differs === 12) report({ type: 'confirmed', event: true, rule: false, time: time() });
  };
  // The event gives the time of a delivery. Looking on a timer finds one that fires no event, or comes while hidden.
  list.addEventListener('change', (event) => {
    look();
    if (delivery && event.matches === delivery.value) delivery.event = true;
  });
  setInterval(look, 250);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      away = true;
      arrived = false;
      report({ type: 'hidden', time: time() });
      return;
    }
    look();
    // A message sent now arrives in a later task, so by then a value delivered in this task is there. So is one from a
    // timer with no delay, which script can hardly tell apart.
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      look();
      away = false;
      report({ type: 'shown', delivered: arrived, time: time() });
    };
    channel.port2.postMessage(null);
  });
  report({ type: 'ready', value, time: time() });
}

function watch_delayed_delivery({ condition, on, off, maxDelay, minInterval, allow = '' }) {
  const $ = (id) => document.getElementById(id);
  const log = (text) => { $('log').textContent += `${new Date().toISOString()} ${text}\n`; };
  const now = () => performance.timeOrigin + performance.now();
  const duration = (seconds) => (seconds % 60 || seconds < 120 ? `${+seconds.toFixed(1)} seconds` : `${seconds / 60} minutes`);
  const known = matchMedia(`(${condition}), not all and (${condition})`).matches;
  const DOCUMENTS = 5;
  const INTERVAL = duration(minInterval);
  const RELOAD = 'Reload and start again.';
  const CHANCE = 'A correct browser can do this by chance, but very rarely: repeat the test to be sure.';

  // The limits, in seconds. Each leaves room for a correct browser, and is in proportion to the feature's own times.
  const TIMER_SLACK = Math.min(1, minInterval / 60); // A delivery is seen up to a frame or a timer late.
  const LATE_SLACK = Math.min(5, maxDelay / 2); // The operating system and a busy browser can add this much.
  // Four of five random delays are this close together once in about 10,000 tests.
  const TOGETHER = maxDelay / 60;
  // Five random delays are all this short once in about 250,000 tests.
  const SHORT = maxDelay / 12;

  // step 1 (hide, change, show), step 2 (change back), done, extra (the optional round), or stopped (start again).
  let phase = 'step 1';
  const values = new Array(DOCUMENTS).fill(null);
  const last = new Array(DOCUMENTS).fill(null); // When a value was last delivered to each document, in ms.
  let shown = new Array(DOCUMENTS).fill(null); // For each document: whether the value came with showing the page.
  let deliveries = new Array(DOCUMENTS).fill(null); // This round's, while the page is visible: { time, delay }.
  let confirmed = 0;
  let changedAt = null;
  let shownAt = null; // When the page was last shown without a change.
  let peek = null; // In the extra round: 'hidden', then the time the page was shown.
  const checks = [
    ['hidden', 'No change arrives while the page is hidden (step 1).'],
    ['shown', 'Every document has the change in the task that fires visibilitychange when the page is shown (step 1).'],
    ['interval', `No document gets a second change within ${INTERVAL} of the first (step 2).`],
    ['delay', `Each document gets the change back at its own random moment, at most ${duration(maxDelay)} after it could (step 2).`],
    ['event', 'Every change fires a change event, and changes the style rules, in every document (both steps).'],
    ...($('again') ? [['extra', `Hiding and showing the page doesn't bring a change within ${INTERVAL} of the last one (the optional round).`]] : []),
  ].map(([id, text]) => {
    const item = document.createElement('li');
    $('checks').append(item);
    return { id, text, item, state: id === 'extra' ? 'optional' : 'waiting', why: '' };
  });
  const get = (id) => checks.find((check) => check.id === id);
  const set = (id, state, why = '') => {
    const check = get(id);
    if (check.state === 'FAILED') return; // A failure stays.
    Object.assign(check, { state, why });
    if (state === 'FAILED') log(`FAILED: ${check.text} ${why}`);
    render();
  };
  function render() {
    for (const { item, state, text, why } of checks) item.textContent = `${state}: ${text} ${why}`;
    const passed = checks.every(({ id, state }) => state === 'ok' || (id === 'extra' && state !== 'FAILED'));
    if (passed && phase === 'step 2') phase = 'done';
    $('pass').disabled = !known || !passed;
    $('fail').disabled = !known;
    $('changed').disabled = !known || phase !== 'step 2' || changedAt !== null;
    if ($('again')) $('again').disabled = !known || phase !== 'done';
  }
  // The round can't show anything any more, though the browser did nothing wrong.
  function stop(why) {
    if (phase === 'extra') {
      phase = 'stopped';
      set('extra', 'optional', why);
      return;
    }
    phase = 'stopped';
    log(why);
    for (const check of checks) if (check.id !== 'extra' && check.state !== 'FAILED') Object.assign(check, { state: 'waiting', why: '' });
    $('result').textContent = why;
    render();
  }

  // Keeps the screen on where the browser can. The page also asks the tester to turn off the automatic screen lock.
  async function stay_awake() {
    try { await navigator.wakeLock?.request('screen'); } catch {}
  }
  for (const id of ['pass', 'fail']) $(id).onclick = () => { $('result').textContent = `Result: ${id.toUpperCase()}`; };
  $('changed').onclick = () => {
    changedAt = now();
    log('you changed the setting back');
    stay_awake();
    render();
  };
  if ($('again')) $('again').onclick = () => {
    phase = 'extra';
    changedAt = now();
    peek = null;
    log('you changed the setting again');
    set('extra', 'waiting', 'Hide the page, and show it again.');
    stay_awake();
  };
  render();
  if (!known) {
    $('result').textContent = `This browser doesn't know ${condition}, so it can't pass this test. The buttons are disabled.`;
    return;
  }

  // All five documents were shown in step 1.
  function check_shown(time) {
    if (shown.every(Boolean)) {
      phase = 'step 2';
      set('shown', 'ok');
      set('hidden', 'ok');
    } else if (get('hidden').state === 'FAILED') {
      return; // It came before the page was shown.
    } else if (shown.some((came, i) => !came && last[i] !== null)) {
      stop(`Some documents had the change before the page was hidden, so the setting was changed while it was visible. ${RELOAD}`);
    } else if (shown.some(Boolean)) {
      set('shown', 'FAILED', 'Only some of the documents had it.');
    } else {
      shownAt = time;
      set('shown', 'waiting', 'The page was shown with no change. If you changed the setting while it was hidden, this check has failed: press Fail.');
    }
  }

  // All five documents got the change back in step 2.
  function check_delays() {
    if (get('interval').state === 'FAILED') return; // They came too early, so there are no delays to check.
    set('interval', 'ok');
    if (changedAt === null) {
      stop(`You didn't press the button after you changed the setting back, so the delays aren't known. ${RELOAD}`);
      return;
    }
    // The change became possible when the minimum interval ended, if the setting had changed by then. Otherwise that
    // moment is only as exact as the tester's hand.
    if (deliveries.some(({ possible }) => changedAt >= possible)) {
      stop(`You changed the setting back after ${INTERVAL}, so the delays aren't known exactly. ${RELOAD}`);
      return;
    }
    const times = deliveries.map(({ time }) => time / 1000).sort((a, b) => a - b);
    const delays = deliveries.map(({ time, possible }) => (time - possible) / 1000);
    const together = Math.min(times[3] - times[0], times[4] - times[1]);
    const text = `The delays: ${delays.map((delay) => `${Math.max(0, delay).toFixed(1)} s`).join(', ')}.`;
    if (delays.some((delay) => delay > maxDelay + LATE_SLACK)) set('delay', 'FAILED', `At least one came too late. ${text}`);
    else if (together < TOGETHER) set('delay', 'FAILED', `Four or more came within ${together.toFixed(2)} s of each other, so the documents don't have delays of their own. ${text} ${CHANCE}`);
    else if (delays.every((delay) => delay < SHORT)) set('delay', 'FAILED', `All of them came within ${duration(SHORT)}, so the delay isn't random up to ${duration(maxDelay)}. ${text} ${CHANCE}`);
    else set('delay', 'ok', text);
  }

  // All five documents got the change in the optional round. Only the interval counts here, and it is checked already.
  function check_extra() {
    if (typeof peek !== 'number' || deliveries.some(({ possible }) => peek >= possible)) {
      stop(`The page wasn't hidden and shown within ${INTERVAL} of the last change, so this round shows nothing.`);
      return;
    }
    const delays = deliveries.map(({ time, possible }) => `${Math.max(0, (time - possible) / 1000).toFixed(1)} s`);
    set('extra', 'ok', `The changes came ${delays.join(', ')} after ${INTERVAL}. They should be spread over ${duration(maxDelay)}, as in step 2.`);
    phase = 'stopped';
    render();
  }

  function receive(index, { type, value, shown: atShow, hidden, delivered, event, rule, time }) {
    const name = index ? `frame ${index}` : 'this page';
    if (type === 'ready' || type === 'delivered') {
      values[index] = value;
      log(`${name}: ${type === 'ready' ? 'starts as' : 'gets'} ${value ? on : off}${atShow ? ', as it is shown' : ''}`);
    }
    if (type === 'hidden' || type === 'shown') if (!index) log(type);
    if (phase === 'stopped') return;

    if (type === 'ready' && value) stop(`The page starts as ${on}. Change the setting so that it is ${off}, reload, and start with step 1.`);
    if (type === 'confirmed' && phase !== 'extra') {
      if (!event) set('event', 'FAILED', `${name} got a change without a change event.`);
      else if (!rule) set('event', 'FAILED', `A style rule in ${name} doesn't agree with matchMedia().`);
      else if (++confirmed < 2 * DOCUMENTS) set('event', 'waiting', `${confirmed} of ${2 * DOCUMENTS} so far.`);
      else set('event', 'ok');
    }
    if (type === 'hidden') {
      shown[index] = null;
      if (phase === 'step 2' && changedAt !== null && get('delay').state === 'waiting') stop('The page was hidden, so reload and start again.');
      if (phase === 'extra' && !index) peek = 'hidden';
    }
    if (type === 'shown') {
      shown[index] = delivered;
      if (phase === 'step 1' && shown.every((came) => came !== null)) check_shown(time);
      if (phase === 'extra' && !index && peek === 'hidden') {
        peek = time;
        set('extra', 'waiting', `Keep the page visible until every document has the change, up to ${duration(minInterval + maxDelay)}.`);
      }
    }
    if (type !== 'delivered') return;

    if (hidden) set('hidden', 'FAILED', `${name} got a change.`);
    const before = last[index];
    last[index] = time;
    if (before !== null && (time - before) / 1000 < minInterval - TIMER_SLACK) {
      set(phase === 'extra' ? 'extra' : 'interval', 'FAILED', `${name} got one after ${((time - before) / 1000).toFixed(1)} s.`);
    }
    if (phase === 'step 1') {
      if (atShow || hidden) return;
      const wait = shownAt === null ? '' : ` ${((time - shownAt) / 1000).toFixed(1)} s after the page was shown`;
      set('shown', 'waiting', `The change came${wait}, while the page was visible. If you changed the setting while it was hidden, ` +
        `this check has failed: press Fail. If you changed it while it was visible, reload and start again.`);
      return;
    }
    if (phase === 'done') return;
    if (atShow) { // The minimum interval was over, so the change came with showing the page, as it must.
      stop(phase === 'extra' ? `The page was hidden when ${INTERVAL} ended, so this round shows nothing.`
        : `The page was hidden when ${INTERVAL} ended, so the change came as it was shown. ${RELOAD}`);
      return;
    }
    if (before === null) return;
    deliveries[index] = { time, possible: before + minInterval * 1000 };
    const got = deliveries.filter(Boolean).length;
    if (got < DOCUMENTS) {
      set(phase === 'extra' ? 'extra' : 'delay', 'waiting', `${got} of ${DOCUMENTS} documents have it.`);
      return;
    }
    if (phase === 'extra') check_extra();
    else check_delays();
    deliveries = new Array(DOCUMENTS).fill(null);
  }

  addEventListener('message', ({ data, source }) => {
    const index = [...$('frames').querySelectorAll('iframe')].findIndex((frame) => frame.contentWindow === source);
    if (index >= 0 && data?.type) receive(index + 1, data);
  });
  for (let i = 1; i < DOCUMENTS; i++) {
    const frame = document.createElement('iframe');
    frame.sandbox = 'allow-scripts'; // An opaque origin, so each frame is cross-origin.
    if (allow) frame.allow = allow;
    frame.title = `Frame ${i}`;
    frame.width = frame.height = 40;
    frame.srcdoc = `<!doctype html><title>Frame ${i}</title><script>(${observe_delivery})(${JSON.stringify(condition)}, (m) => parent.postMessage(m, '*'));<\/script>`;
    $('frames').append(frame);
  }
  observe_delivery(condition, (message) => receive(0, message));
}
