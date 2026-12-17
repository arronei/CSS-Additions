// A query module served without `External-Query-Module: ?1`, so it must never be evaluated.
globalThis.notOptedInEvaluated = true;
export default () => true;
