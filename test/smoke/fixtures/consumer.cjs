'use strict';

const assert = require('node:assert/strict');
const init = require('@alexey-gara/ag-base-types');
const api = {};

assert.equal(typeof init, 'function');
init(api);
assert.equal(api.asUInt8(300), 255);
assert.equal(api.asDegrees360(-90), 270);
