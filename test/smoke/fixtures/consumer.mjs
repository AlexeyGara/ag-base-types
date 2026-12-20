// Exercises the packed ESM initializer and the automatic registration entry point.
// Run through `pnpm smoke` after installing the packed package in a temporary project.

import assert from 'node:assert/strict';
import checkApi from './check-api.cjs';

const originalFirst = Array.prototype.first;
const { default: init, init: namedInit } = await import('@alexey-gara/ag-base-types');

const api = {};

assert.equal(init, namedInit);
assert.equal(globalThis.asUInt8, undefined);
assert.equal(Array.prototype.first, originalFirst);
assert.equal(init(api), api);
checkApi(api);
assert.equal(globalThis.asUInt8, undefined);

await import('@alexey-gara/ag-base-types/register');
checkApi(globalThis);
assert.equal(asDegrees180(190), -170);
