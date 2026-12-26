// Checks that a CommonJS TypeScript consumer can load global utilities by importing the registration entry.
// Run through `pnpm smoke` with TypeScript NodeNext resolution.

import '@alexey-gara/ag-base-types/register';

const sum: uint = plusUInt(1, 1, true);
if (sum !== 2 || plusUInt !== globalThis.plusUInt) throw new Error('Missing registered helper');

const byte: uint8 = asUInt8(255);
if (byte !== 255) throw new Error('CommonJS registration failed');
