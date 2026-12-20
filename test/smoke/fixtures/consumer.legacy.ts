import initBaseTypes from '@alexey-gara/ag-base-types';

const api = {} as Global;
initBaseTypes(api);

const byte: uint8 = api.asUInt8(255);
const angle: degrees180 = api.asDegrees180(190);
void byte;
void angle;
