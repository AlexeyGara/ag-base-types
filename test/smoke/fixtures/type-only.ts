// Load ambient types without a runtime import, as in downstream declaration files.
// Compiled with the local-only probe by pnpm smoke using bundler resolution.

import type {} from '@alexey-gara/ag-base-types';

export type FrameStep = { delta: uint; scale: numberZeroOrMore };
