// Checks that a CommonJS TypeScript consumer can load global utilities by importing the registration entry.
// Run through `pnpm smoke` with TypeScript NodeNext resolution.

import '@alexey-gara/ag-base-types/register';

const byte: uint8 = asUInt8(255);
if (byte !== 255) throw new Error('CommonJS registration failed');
