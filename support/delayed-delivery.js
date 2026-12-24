// Checks delayed change delivery for a media condition, on a *-manual.html page: a person changes the setting, and this
// script watches when the change arrives in five documents of one page (the page itself and four frames of other origins),
// in new frames, and in other windows.
// https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions
//
//   watch_delayed_delivery({ condition: '(connection: metered)', on: 'metered', off: 'unmetered', maxDelay: 60, minInterval: 600 })
//
// condition: true for one of the feature's two values; on and off: the names of the values where it is true and false.
// maxDelay and minInterval: the feature's maximum delay and minimum interval, in seconds.
// allow: optional, the frames' allow attribute, for a feature that a permissions policy restricts in frames.
//
// The page needs elements with the ids checks (a <ul>), log, pass, fail, result, and frames, which must stay in view, and
// a button with the id changed, for "I changed it back". Two more buttons each add a check:
//   window: opens another window, which shows whether each page has a random delay of its own, and whether a reload by
//   script brings the change early. Pass then needs two windows. Without this button nothing checks that.
//   again: starts the optional extra round.
// The script opens delayed-delivery-window.html, beside this file, and loads nothing else, so a page also works from a
// local copy of the repository. The page's steps:
//   1. The page starts with the off value. Hide it, change the setting, wait 10 seconds, and show it.
//   2. Change the setting back, and press the first button before the minimum interval is over. Open two windows, side by
//      side or one after the other, and leave each one visible until it closes. Show the page again before the minimum
//      interval is over, if a window covered it, and keep it visible until the maximum delay has passed too.
//   Optional: change the setting again, press the last button, hide the page and show it within the minimum interval,
//   and keep it visible as long as in step 2. Windows that weren't opened in step 2 can be opened here.
//
// What the checks of new documents can't find: a new frame that has the change less than a second before the page (or a
// tenth of the maximum delay, if that is less), a leak while the browser suspends the timers of a hidden page, and a leak
// in documents that this script doesn't create, such as those of a window opened with noopener or of a prerendered page.
'use strict';

const DELIVERY_WINDOW = new URL('delayed-delivery-window.html', document.currentScript.src).href;

// Runs in each document, and reports to the page:
//   { type: 'ready', value, hidden }              the value at the start;
//   { type: 'delivered', value, shown, hidden }   the value changed; shown: in the task that fires visibilitychange;
//   { type: 'confirmed', event, rule }            whether that delivery fired a change event, and style rules followed;
//   { type: 'hidden' }, { type: 'shown', delivered }.
// Each has the time, on a clock that all documents share.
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
  report({ type: 'ready', value, hidden: away, time: time() });
}

// Runs in delayed-delivery-window.html. Its address ends in the window's number, the condition, the time in seconds by
// which the change must come, and the value that the window must start with. Reloads the window once: a reload by script
// doesn't bring the change either. Closes the window when it has the change.
function report_from_window() {
  const [number, condition, limit, start] = JSON.parse(decodeURIComponent(location.hash.slice(1)));
  const text = document.getElementById('text');
  if (!opener) {
    text.textContent = 'This window can\'t reach the page that opened it, so it shows nothing here. Close it.';
    return;
  }
  // A browser can create a window hidden, and show it before this script runs. Showing it brings the change at once.
  const born_hidden = document.visibilityState === 'hidden' ||
    performance.getEntriesByType('visibility-state').some(({ name }) => name === 'hidden');
  const now = () => performance.timeOrigin + performance.now();
  const before = history.state; // From before the reload: { born }.
  if (!before && !born_hidden && matchMedia(condition).matches === start) {
    history.replaceState({ born: performance.timeOrigin }, '');
    location.reload();
    return;
  }
  // The window is a page of its own, so its random delay starts when it is created, and not when it has loaded.
  const born = before?.born ?? performance.timeOrigin;
  const report = (message) => opener.postMessage({ ...message, window: number, age: (now() - born) / 1000 }, '*');
  let finished = false;
  const done = () => {
    finished = true;
    text.textContent = 'This window has what it needs, and closes now. If it doesn\'t, close it, and go back to the test.';
    setTimeout(() => close(), 500);
  };
  setTimeout(() => {
    if (!finished) text.textContent = 'The change should have come by now. Close this window, and read what the test says about it.';
  }, limit * 1000);
  observe_delivery(condition, (message) => {
    if (message.type === 'ready') Object.assign(message, { hidden: message.hidden || born_hidden, reloaded: !!before });
    report(message);
    // With the change there already, nothing more comes.
    if (message.type === 'confirmed' || (message.type === 'ready' && message.value !== start)) done();
  });
  (async () => { try { await navigator.wakeLock?.request('screen'); } catch {} })();
}

function watch_delayed_delivery({ condition, on, off, maxDelay, minInterval, allow = '' }) {
  const $ = (id) => document.getElementById(id);
  const log = (text) => { $('log').textContent += `${new Date().toISOString()} ${text}\n`; };
  const now = () => performance.timeOrigin + performance.now();
  const duration = (seconds) => (seconds % 60 || seconds < 120 ? `${+seconds.toFixed(1)} seconds` : `${seconds / 60} minutes`);
  const known = matchMedia(`(${condition}), not all and (${condition})`).matches;
  const name_of = (value) => (value ? on : off);
  const DOCUMENTS = 5;
  const INTERVAL = duration(minInterval);
  const RELOAD = 'Reload and start again.';
  const CHANCE = 'A correct browser can do this by chance, but very rarely: repeat the test to be sure.';

  // The limits, in seconds. Each leaves room for a correct browser, and is in proportion to the feature's own times.
  const TIMER_SLACK = Math.min(1, minInterval / 60); // A delivery is seen up to a frame or a timer late.
  const LATE_SLACK = Math.min(5, maxDelay / 2); // The operating system and a busy browser can add this much.
  // The documents of a page change in one rendering update. Frames of other origins can be in other processes, and learn of
  // it a little later, but never this much. Five documents with delays of their own are this close together less than once
  // in 2,000 tests.
  const TOGETHER = Math.min(1, maxDelay / 10);
  // Two windows that get the change within this time of each other, or after delays this similar, may share one delay. By
  // chance, a pair does so at most three times in 100, and two pairs in a row at most once in about 1,100 tests.
  const SAME = maxDelay * 0.0075;
  // All of a number of random delays are shorter than this once in 2,000 tests: for three, 8% of the maximum delay.
  const short = (count) => maxDelay * (1 / 2000) ** (1 / count);
  const PROBE_EVERY = Math.min(1, maxDelay / 10); // Between two new frames.

  // step 1 (hide, change, show), step 2 (change back), done, extra (the optional round), or stopped (start again).
  let phase = 'step 1';
  let restart = false; // Whether the page has to be loaded again.
  const last = new Array(DOCUMENTS).fill(null); // When a value was last delivered to each document, in ms.
  let shown = new Array(DOCUMENTS).fill(null); // For each document: whether the value came with showing the page.
  let deliveries = new Array(DOCUMENTS).fill(null); // This round's, while the page is visible: { time, received, possible }.
  let confirmed = 0;
  let changedAt = null;
  let shownAt = null; // When the page was last shown without a change.
  let peek = null; // In the extra round: 'hidden', then the time the page was shown.
  let pageDelay = null; // The page's own delay in step 2, in seconds.
  const history = []; // The page's values: { value, time }.
  const newFrames = { early: 0, same: 0, cross: 0 }; // How many were read: before the button was pressed, and after it.
  const windows = []; // { number, start, win, opened, open, ready, hidden, delay, time, early }.
  const samples = []; // The windows that got the change while they were visible.
  let pairsAlike = 0; // Pairs of windows that seem to share a delay.
  let kept = false; // Whether a window had this page's value after script had reloaded it.
  const loads = []; // For each window that had the change by then instead: its age when it had loaded, in seconds.
  const checks = [
    ['hidden', 'No change arrives while the page is hidden (step 1).'],
    ['shown', 'Every document has the change in the task that fires visibilitychange when the page is shown (step 1).'],
    ['interval', `The page doesn't get a second change within ${INTERVAL} of the first (step 2).`],
    ['delay', `The page gets the change back after a random delay of at most ${duration(maxDelay)} (step 2).`],
    ['together', 'The page and its four frames, which have other origins, get the change at the same moment (step 2).'],
    ['new', 'A new frame has the page\'s value, so it doesn\'t reveal a change early (both steps).'],
    ...($('window') ? [['windows', 'Another window starts with this page\'s value, keeps it when script reloads the window, and gets the change after a random delay of its own (step 2).']] : []),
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
    if (!check || check.state === 'FAILED') return; // A failure stays.
    if (id === 'windows' && check.state === 'ok' && state !== 'FAILED') return; // One more window can't take this back.
    Object.assign(check, { state, why });
    if (state === 'FAILED') log(`FAILED: ${check.text} ${why}`);
    render();
  };
  const settled = ({ state }) => state === 'ok' || state === 'skipped';
  const windows_needed = () => $('window') && get('windows').state === 'waiting';
  function render() {
    for (const { item, state, text, why } of checks) item.textContent = `${state}: ${text} ${why}`;
    const all_but = (...ids) => checks.every((check) => settled(check) || (ids.includes(check.id) && check.state !== 'FAILED'));
    if (phase === 'step 2' && all_but('extra', 'windows')) {
      phase = 'done';
      if (windows_needed() && samples.length + windows.filter(({ open }) => open).length < 2) {
        set('windows', 'waiting', `This needs two windows, opened while the page waits for a change.${$('again') ? ' Open the rest in the optional round.' : ` ${RELOAD}`}`);
      }
    }
    $('pass').disabled = !known || !all_but('extra');
    $('fail').disabled = !known;
    $('changed').disabled = !known || phase !== 'step 2' || changedAt !== null;
    if ($('window')) $('window').disabled = !known || !waiting() || !['waiting', 'skipped'].includes(get('windows').state);
    if ($('again')) $('again').disabled = !known || phase !== 'done';
  }
  // Whether the setting has changed and the page doesn't have the change yet.
  function waiting() {
    return changedAt !== null && deliveries[0] === null && (phase === 'step 2' || phase === 'extra');
  }
  // The round can't show anything any more, though the browser did nothing wrong.
  function stop(why) {
    if (phase === 'extra') {
      end_extra();
      set('extra', 'optional', why);
      return;
    }
    phase = 'stopped';
    restart = true;
    log(why);
    for (const check of checks) if (check.id !== 'extra' && check.state !== 'FAILED') Object.assign(check, { state: 'waiting', why: '' });
    $('result').textContent = why;
    render();
  }
  function end_extra() {
    phase = windows_needed() ? 'done' : 'stopped'; // Another round, if it is needed for the windows.
    deliveries = new Array(DOCUMENTS).fill(null);
    changedAt = null;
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
  if ($('window')) $('window').onclick = open_window;
  if ($('again')) $('again').onclick = () => {
    phase = 'extra';
    changedAt = now();
    peek = null;
    deliveries = new Array(DOCUMENTS).fill(null);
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

  // A document got the change while the page was visible, in step 2 or the optional round. They all get it together.
  function check_together() {
    const got = deliveries.filter(Boolean);
    // By their own clocks, and by the moment this page heard of it: a clock or a message can be late, but not both.
    const spread = Math.min(...['time', 'received'].map((clock) => {
      const times = got.map((delivery) => delivery[clock]);
      return (Math.max(...times) - Math.min(...times)) / 1000;
    }));
    if (spread > TOGETHER) set('together', 'FAILED', `Two documents got it ${spread.toFixed(1)} s apart.`);
    if (got.length === 1) {
      const round = deliveries;
      setTimeout(() => {
        const missing = round.filter((delivery) => !delivery).length;
        if (missing && !restart && round === deliveries && document.visibilityState === 'visible') {
          set('together', 'FAILED', `${missing} of ${DOCUMENTS} documents still didn't have it after ${duration(10 * TOGETHER)}.`);
        }
      }, 10000 * TOGETHER);
    }
    return spread;
  }

  // All five documents got the change back in step 2.
  function check_delay(spread) {
    if (get('interval').state === 'FAILED') return; // They came too early, so there is no delay to check.
    set('interval', 'ok');
    if (changedAt === null) {
      stop(`You didn't press the button after you changed the setting back, so the delay isn't known. ${RELOAD}`);
      return;
    }
    // The change became possible when the minimum interval ended, if the setting had changed by then. Otherwise that
    // moment is only as exact as the tester's hand.
    if (changedAt >= deliveries[0].possible) {
      stop(`You changed the setting back after ${INTERVAL}, so the delay isn't known exactly. ${RELOAD}`);
      return;
    }
    if (!newFrames.same || !newFrames.cross) {
      stop(`The change came before the page could try new frames. ${RELOAD}`);
      return;
    }
    pageDelay = Math.max(0, (deliveries[0].time - deliveries[0].possible) / 1000);
    if (pageDelay > maxDelay + LATE_SLACK) set('delay', 'FAILED', `It came too late, after ${pageDelay.toFixed(1)} s.`);
    else set('delay', 'ok', `The delay: ${pageDelay.toFixed(1)} s.`);
    set('together', 'ok', `They got it within ${spread.toFixed(2)} s.`);
    const { early, same, cross } = newFrames;
    set('new', 'ok', `The page tried ${early} new frames in step 1, and ${same + cross} while it waited for the change in step 2.`);
    check_short();
  }

  // Whether the delays are random up to the maximum delay, as far as so few can show it. Runs once, with all of them.
  let shortChecked = false;
  function check_short() {
    if (shortChecked || pageDelay === null || windows_needed()) return;
    shortChecked = true;
    const delays = [pageDelay, ...samples.map(({ delay }) => delay)];
    const limit = short(delays.length);
    if (delays.some((delay) => delay >= limit)) return;
    set('delay', 'FAILED', `${delays.length > 1 ? 'The delays of this page and the windows are' : 'The delay is'} under ${duration(limit)}: ` +
      `${delays.map((delay) => `${delay.toFixed(1)} s`).join(', ')}. So the delay isn't random up to ${duration(maxDelay)}. ${CHANCE}`);
  }

  // All five documents got the change in the optional round. Only the interval counts here, and it is checked already.
  function check_extra(spread) {
    if (typeof peek !== 'number' || peek >= deliveries[0].possible) {
      stop(`The page wasn't hidden and shown within ${INTERVAL} of the last change, so this round doesn't show what that does.`);
      return;
    }
    const delay = Math.max(0, (deliveries[0].time - deliveries[0].possible) / 1000);
    end_extra();
    set('extra', 'ok', `The change came ${delay.toFixed(1)} s after ${INTERVAL}, in all documents within ${spread.toFixed(2)} s. ` +
      `This delay is random too: if it is almost 0 each time you do this round, press Fail.`);
  }

  // ---- New frames ----
  // A document that is created while a change is waiting has the page's value, and not the setting's.
  let probe = null; // The frame that hasn't answered yet: { frame, kind, from }.
  // value: true, false, or null if the document doesn't know the feature. It was read between from and to, in ms.
  function check_new(what, value, from, to, id = 'new') {
    // The page can hear of a delivery a little after the new document, so wait before comparing.
    setTimeout(() => {
      const first = from - TOGETHER * 1000;
      const end = to + TOGETHER * 1000;
      const had = history.filter((entry, i) => entry.time <= end && (history[i + 1]?.time ?? Infinity) >= first).map((entry) => entry.value);
      if (restart || had.includes(value)) return;
      set(id, 'FAILED', value === null ? `${what} didn't know the feature.`
        : `${what} started as ${name_of(value)}, while this page had ${name_of(had[0])}.`);
    }, TOGETHER * 1000);
  }
  function read_new(win) {
    if (!win.matchMedia(`(${condition}), not all and (${condition})`).matches) return null;
    return win.matchMedia(condition).matches;
  }
  function count_new(kind) {
    if (phase === 'step 1') newFrames.early++;
    else if (phase === 'step 2' && waiting()) newFrames[kind]++;
  }
  const PROBE = `<!doctype html><title>New frame</title><script>(${(condition) => {
    const known = matchMedia(`(${condition}), not all and (${condition})`).matches;
    parent.postMessage({ type: 'new', value: known ? matchMedia(condition).matches : null }, '*');
  }})(${JSON.stringify(condition)});<\/script>`;
  let turn = 0;
  function try_new_frame() {
    if (phase === 'done' || phase === 'stopped' || !history.length) return;
    if (probe) {
      if (now() - probe.from < 10000) return; // A busy browser can take a while.
      probe.frame.remove();
    }
    const kind = ['blank', 'cross', 'srcdoc', 'cross'][turn++ % 4];
    const frame = document.createElement('iframe');
    frame.title = 'New frame';
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position: absolute; inset: 0 auto auto 0; width: 10px; height: 10px; border: 0;';
    if (kind === 'cross') {
      frame.sandbox = 'allow-scripts';
      if (allow) frame.allow = allow;
    }
    if (kind !== 'blank') frame.srcdoc = PROBE;
    const from = now();
    probe = { frame, kind, from };
    $('frames').append(frame);
    if (kind === 'blank') answer_new(read_new(frame.contentWindow));
  }
  function answer_new(value) {
    const { frame, kind, from } = probe;
    probe = null;
    frame.remove();
    count_new(kind === 'cross' ? 'cross' : 'same');
    check_new(`A new frame ${kind === 'cross' ? 'of another origin' : 'of this page\'s origin'}`, value, from, now());
  }

  // ---- Other windows ----
  // A window that script opens starts with this page's value, and has a delay of its own from then on. A new window has no
  // minimum interval, so it gets the change that this page still waits for within the maximum delay.
  function open_window() {
    const number = windows.length;
    const from = now();
    // Side by side on a computer. A phone opens a tab, which hides this page until it closes.
    const place = `popup,width=420,height=260,top=40,left=${Math.max(0, (screen.availLeft ?? 0) + screen.availWidth - 460 * (1 + number % 2))}`;
    const start = history.at(-1).value;
    const win = window.open(`${DELIVERY_WINDOW}#${encodeURIComponent(JSON.stringify([number, condition, maxDelay + LATE_SLACK, start]))}`, '_blank', place);
    if (!win) {
      set('windows', 'skipped', 'The browser didn\'t open a window. If it blocks pop-ups, allow them for this page, and press the button again. If it can\'t open windows, the test goes on without them.');
      return;
    }
    windows.push({ number, start, win, open: true, ready: false, hidden: false, delay: null, time: null, opened: from });
    log(`window ${number + 1}: opened`);
    // The first document of a window is an empty one of this page's origin, so this page can read it at once.
    let value;
    try { value = read_new(win); } catch {}
    if (value === true || value === false) check_new(`Window ${number + 1}`, value, from, now(), 'windows');
    const count = samples.length + windows.filter(({ open }) => open).length;
    set('windows', 'waiting', count % 2 ? 'Leave the window visible until it closes. Open another one at once, if both can be visible, and otherwise when this one has closed.'
      : 'Leave the windows visible until they close.');
  }
  function receive_window({ window: number, type, value, hidden, reloaded, shown: atShow, event, rule, time, age }) {
    const it = windows[number];
    if (!it || restart) return;
    const name = `window ${number + 1}`;
    if (type === 'ready') {
      it.ready = true;
      log(`${name}: ${value === it.start ? 'starts as' : 'has loaded, and has'} ${name_of(value)}`);
      if (!hidden && value !== it.start) loads.push(age);
      else if (!hidden && reloaded) kept = true;
    }
    if (type === 'confirmed') {
      if (!event) set('event', 'FAILED', `${name} got a change without a change event.`);
      else if (!rule) set('event', 'FAILED', `A style rule in ${name} doesn't agree with matchMedia().`);
    }
    if (it.delay !== null) return;
    if (type === 'hidden' || (type === 'ready' && hidden)) {
      it.hidden = true;
      it.open = false;
      // A browser that opens windows in the background would never get further.
      if (windows.filter((one) => one.hidden).length < 3) set('windows', 'waiting', `Window ${number + 1} was hidden. Then the change comes when it is shown, so it doesn't count. Close it, and open another.`);
      else set('windows', 'skipped', 'Three windows were hidden before they had the change. If you can keep a window visible, press the button again. If you can\'t, the test goes on without them.');
      return;
    }
    // A short delay can be over before the window has loaded.
    if (type === 'delivered' || (type === 'ready' && value !== it.start)) {
      if (type === 'delivered') log(`${name}: gets ${name_of(value)}${atShow ? ', as it is shown' : ''}`);
      if (it.hidden || atShow || hidden) return;
      Object.assign(it, { delay: age, time, open: false, early: type === 'ready' });
      if (age > maxDelay + LATE_SLACK) {
        set('windows', 'waiting', `Window ${number + 1} got the change only ${age.toFixed(1)} s after it opened. If the setting had changed before that, this check has failed: press Fail. Otherwise open another window.`);
        return;
      }
      samples.push(it);
      check_windows();
    }
  }
  function check_windows() {
    const text = `The delays of the windows: ${samples.map(({ delay }) => `${delay.toFixed(1)} s`).join(', ')}.`;
    if (samples.length % 2) {
      set('windows', 'waiting', `${text} ${windows.some(({ open }) => open) ? 'Leave the other window visible until it closes.' : 'Open another window.'}`);
      return;
    }
    const [a, b] = samples.slice(-2);
    // If both had the change before they had loaded, these times say how long that took, and not how long the delays were.
    // check_short() finds a browser that has no delay.
    const loading = a.early && b.early;
    const similar = Math.abs(a.delay - b.delay) < SAME;
    const apart = Math.abs(a.time - b.time) / 1000;
    const alike = !loading && (similar || apart < SAME);
    if (alike) pairsAlike++;
    // The delay can end while a window loads and is reloaded, but not in one window after the other.
    if (!kept && loads.length > 1 && loads.reduce((chance, time) => chance * time / maxDelay, 1) < 1 / 1000) {
      set('windows', 'FAILED', `Each window had the change as soon as it had loaded, or after script had reloaded it, so a new page reveals a change early. ${CHANCE}`);
    } else if (!kept) set('windows', 'waiting', `${text} None of them had this page's value once it had loaded, which can be chance. Open two more windows.`);
    else if (!alike) set('windows', 'ok', text);
    else if (pairsAlike < 2) set('windows', 'waiting', `${text} ${similar ? 'They are' : `The windows got the change within ${apart.toFixed(2)} s of each other, which is`} suspiciously alike, but that can be chance. Open two more windows, both at once if they can both be visible.`);
    else set('windows', 'FAILED', `${text} Twice, two windows had ${similar ? 'the same delay' : 'the change at the same moment'}, so they don't have delays of their own. ${CHANCE}`);
    check_short();
  }
  function look_at_windows() {
    if (restart) return;
    for (const it of windows) {
      if (!it.open) continue;
      const age = (now() - it.opened) / 1000;
      // A message from the window can still be on its way when it has closed.
      it.closed = it.win.closed ? (it.closed ?? 0) + 1 : 0;
      if (it.closed > 4 && it.delay === null) {
        it.open = false;
        // A browser that keeps the two apart can say that the window is closed, or never deliver its messages.
        if (it.ready) set('windows', 'waiting', `Window ${it.number + 1} was closed before it had the change. Open another.`);
        else set('windows', 'skipped', 'The window can\'t reach this page in this browser, or it was closed at once. The test goes on without it.');
      } else if (it.ready && age > maxDelay + 2 * LATE_SLACK && !it.late) {
        it.late = true;
        set('windows', 'waiting', `Window ${it.number + 1} still doesn't have the change after ${duration(Math.floor(age))}. If you changed the setting before you opened it, and it was visible all the time, this check has failed: press Fail.`);
      } else if (!it.ready && age > 30 && !it.late) {
        it.late = true;
        set('windows', 'skipped', 'The window didn\'t answer, so it can\'t reach this page in this browser. The test goes on without it.');
      }
    }
  }

  function receive(index, { type, value, shown: atShow, hidden, delivered, event, rule, time }) {
    const name = index ? `frame ${index}` : 'this page';
    if (type === 'ready' || type === 'delivered') {
      if (!index) history.push({ value, time });
      log(`${name}: ${type === 'ready' ? 'starts as' : 'gets'} ${name_of(value)}${atShow ? ', as it is shown' : ''}`);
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
    // The page can be hidden while the minimum interval lasts, such as behind another window. Afterward the change comes when
    // the page is shown, and not after a random delay.
    const possible = last[0] === null ? Infinity : last[0] + minInterval * 1000;
    if ((type === 'hidden' || type === 'shown') && !index && phase === 'step 2' && waiting() && time > possible) {
      stop(`The page was hidden after ${INTERVAL}, before it had the change. ${RELOAD}`);
      return;
    }
    if (type === 'hidden') {
      shown[index] = null;
      if (phase === 'extra' && !index) peek = 'hidden';
    }
    if (type === 'shown') {
      if (!index && waiting()) stay_awake(); // Hiding the page let the screen turn off again.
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
    // Step 2 is over when all documents have the change. It can stay the phase after a failure, or for the last events.
    if (phase === 'done' || (phase === 'step 2' && deliveries.every(Boolean))) return;
    if (atShow) { // The minimum interval was over, so the change came with showing the page, as it must.
      stop(phase === 'extra' ? `The page was hidden when ${INTERVAL} ended, so this round shows nothing.`
        : `The page was hidden when ${INTERVAL} ended, so the change came as it was shown. ${RELOAD}`);
      return;
    }
    if (before === null) return;
    deliveries[index] = { time, received: now(), possible: before + minInterval * 1000 };
    const spread = check_together();
    const got = deliveries.filter(Boolean).length;
    if (got < DOCUMENTS) {
      set(phase === 'extra' ? 'extra' : 'delay', 'waiting', `${got} of ${DOCUMENTS} documents have it.`);
      return;
    }
    if (phase === 'extra') check_extra(spread);
    else check_delay(spread);
  }

  const frames = [];
  addEventListener('message', ({ data, source }) => {
    if (!data?.type) return;
    const index = frames.findIndex((frame) => frame.contentWindow === source);
    if (index >= 0) receive(index + 1, data);
    else if (probe && data.type === 'new' && probe.frame.contentWindow === source) answer_new(data.value);
    else if (Number.isInteger(data.window)) receive_window(data);
  });
  for (let i = 1; i < DOCUMENTS; i++) {
    const frame = document.createElement('iframe');
    frame.sandbox = 'allow-scripts'; // An opaque origin, so each frame is cross-origin.
    if (allow) frame.allow = allow;
    frame.title = `Frame ${i}`;
    frame.width = frame.height = 40;
    frame.srcdoc = `<!doctype html><title>Frame ${i}</title><script>(${observe_delivery})(${JSON.stringify(condition)}, (m) => parent.postMessage(m, '*'));<\/script>`;
    frames.push(frame);
    $('frames').append(frame);
  }
  observe_delivery(condition, (message) => receive(0, message));
  setInterval(try_new_frame, PROBE_EVERY * 1000);
  setInterval(look_at_windows, 500);
}
