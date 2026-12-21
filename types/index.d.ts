/// <reference path="../global.d.ts" />

/** Installs the base type helpers on the target and returns that same object. */
declare function init<T extends object>(target: T): T & Global;

export { init };
export default init;
