// A query module whose answer the test changes, and asks for again with refresh().
globalThis.watched ??= { answer: false, calls: 0, watches: 0, refresh: null, signal: null };

export default function () {
  watched.calls++;
  return watched.answer;
}

export function watch(refresh, signal) {
  watched.watches++;
  watched.refresh = refresh;
  watched.signal = signal;
}
