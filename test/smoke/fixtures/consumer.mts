// Checks the packed ESM initializer, global declarations, and runtime calls from TypeScript.
// Compiled and executed by `pnpm smoke` using NodeNext resolution.

import init, { init as namedInit } from '@alexey-gara/ag-base-types';

const api = init({ format: 'esm' });

const byte: uint8 = api.asUInt8(255);
const angle: degrees180 = api.asDegrees180(270);
const hasSameDefaultAndNamedExport: boolean = init === namedInit;
init(globalThis);
if (api.format !== 'esm' || !hasSameDefaultAndNamedExport || byte !== 255 || angle !== -90 || asUInt8(300) !== 255) {
	throw new Error('TypeScript ESM initialization failed');
}
