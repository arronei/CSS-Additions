// A query module for the tests. The first value says how to answer.
globalThis.queryModule ??= { evaluations: 0, calls: [], watchCalls: [] };
queryModule.evaluations++;

export default function (...values) {
  queryModule.calls.push(values);
  const [how, ...rest] = values;
  switch (how) {
    case undefined: return true;
    case 'true': return true;
    case 'false': return false;
    case 'promise-true': return Promise.resolve(true);
    case 'later-false': return new Promise((resolve) => setTimeout(() => resolve(false), 50));
    case 'truthy': return 1;
    case 'nothing': return undefined;
    case 'promise-string': return Promise.resolve('true');
    case 'throw': throw new Error('asked to throw');
    case 'reject': return Promise.reject(new Error('asked to reject'));
    case 'types': return rest.length === 3 && rest[0] === 'a' && rest[1] === 1.5 && rest[2] === 10;
    default: return false;
  }
}

export function watch(refresh, signal) {
  queryModule.watchCalls.push({ refresh, signal });
}
