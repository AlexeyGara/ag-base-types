import init, { init as namedInit } from '@alexey-gara/ag-base-types';

const api = {} as Global;
init(api);

const byte: uint8 = api.asUInt8(255);
const angle: degrees180 = api.asDegrees180(190);
const hasSameDefaultAndNamedExport: boolean = init === namedInit;
void byte;
void angle;
void hasSameDefaultAndNamedExport;
