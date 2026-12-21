// Checks the packed CommonJS initializer, global declarations, and runtime calls from TypeScript.
// Compiled and executed by `pnpm smoke` using NodeNext resolution.

import init = require('@alexey-gara/ag-base-types');

const api = init({ format: 'cjs' });

const byte: uint8 = api.asUInt8(255);
const angle: degrees180 = api.asDegrees180(270);
init(globalThis);
if (api.format !== 'cjs' || byte !== 255 || angle !== -90 || asUInt8(300) !== 255) {
	throw new Error('TypeScript CommonJS initialization failed');
}
