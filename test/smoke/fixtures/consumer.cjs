// Exercises the packed CommonJS initializer and the automatic registration entry point.
// Run through `pnpm smoke` after installing the packed package in a temporary project.

'use strict';

const assert = require('node:assert/strict');
const checkApi = require('./check-api.cjs');
const originalFirst = Array.prototype.first;
const init = require('@alexey-gara/ag-base-types');
const api = {};

assert.equal(typeof init, 'function');
assert.equal(globalThis.asUInt8, undefined);
assert.equal(Array.prototype.first, originalFirst);
assert.equal(init(api), api);
checkApi(api);
assert.equal(globalThis.asUInt8, undefined);

require('@alexey-gara/ag-base-types/register');
checkApi(globalThis);
assert.equal(asUInt8(300), 255);
