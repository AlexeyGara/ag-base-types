// Checks that an ESM TypeScript consumer can load global utilities by importing the registration entry.
// Run through `pnpm smoke` with TypeScript NodeNext resolution.

import '@alexey-gara/ag-base-types/register';

const angle: degrees360 = asDegrees360(-90);
if (angle !== 270) throw new Error('ESM registration failed');
