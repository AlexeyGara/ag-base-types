// Checks ESM registration and the 2.0 migration examples against the packed runtime.
// Run through `pnpm smoke` with TypeScript NodeNext resolution.

import '@alexey-gara/ag-base-types/register';

const sum: uint = plusUInt(1, 1, true);
if (sum !== 2 || plusUInt !== globalThis.plusUInt) throw new Error('Missing registered helper');

const angle: degrees360 = asDegrees360(-90);
if (angle !== 270) throw new Error('ESM registration failed');

function checkValue<T extends number>(actual: T, expected: number): void {
	if (actual !== expected) throw new Error(`Expected ${expected}, got ${actual}`);
}

checkValue<uint8>(asUInt8(9), 9);
checkValue<int8>(asInt8(-11), -11);
checkValue<degrees360>(asDegrees360(0.001), 0.001);
checkValue<alpha>(asAlpha(0.4), 0.4);
checkValue<ratio>(asRatio(0.6), 0.6);
checkValue<percent>(asPercent(2), 2);
checkValue<numberMoreZero>(asGreater0(10000), 10000);
checkValue<colorRGB>(asColorRGB(0x000009), 0x000009);
