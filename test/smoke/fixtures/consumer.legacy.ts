// Checks that classic TypeScript node resolution finds the initializer and global types.
// Compiled by `pnpm smoke` against the packed package.

import initBaseTypes from '@alexey-gara/ag-base-types';

const api = initBaseTypes({});

const byte: uint8 = api.asUInt8(255);
const angle: degrees180 = api.asDegrees180(190);
void byte;
void angle;
