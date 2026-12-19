import assert from 'node:assert/strict';
import init, { init as namedInit } from '@alexey-gara/ag-base-types';

const api = {};

assert.equal(init, namedInit);
init(api);
assert.equal(api.asUInt8(300), 255);
assert.equal(api.asDegrees180(190), -170);
