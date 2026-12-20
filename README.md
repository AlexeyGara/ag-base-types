# @alexey-gara/ag-base-types

Reusable TypeScript base types and runtime helpers for bounded integers, numeric values, angles, colors, ratios, percentages, and common value checks.

The package has CommonJS and ESM runtime entry points. TypeScript consumers get the ambient value types and helper signatures when they import the package.

## Install

```bash
npm install @alexey-gara/ag-base-types
```

Or with pnpm:

```bash
pnpm add @alexey-gara/ag-base-types
```

The package requires Node.js 18 or newer. It has no runtime dependencies.

## Initialize the helpers

Importing the package does not modify global state. Call the initializer once with the object that should receive the helper functions. Passing `globalThis` installs them as globals; passing an object creates a separate helper API.

### ESM JavaScript or TypeScript

```ts
import initBaseTypes from '@alexey-gara/ag-base-types';

initBaseTypes(globalThis);

const byte = asUInt8(300); // 255
const normalizedAngle = asDegrees360(-90); // 270
```

ESM also exposes a named `init` export:

```ts
import { init } from '@alexey-gara/ag-base-types';

init(globalThis);
```

### CommonJS JavaScript

```js
const initBaseTypes = require('@alexey-gara/ag-base-types');

initBaseTypes(globalThis);

console.log(asUInt8(300)); // 255
```

### TypeScript CommonJS

For a `.cts` file or a CommonJS TypeScript project, use TypeScript's `import = require` form:

```ts
import initBaseTypes = require('@alexey-gara/ag-base-types');

initBaseTypes(globalThis);
const byte: uint8 = asUInt8(200);
```

The declarations support both NodeNext ESM and CommonJS resolution. The package also provides a top-level `types` fallback for TypeScript projects using classic Node module resolution.

### A separate API object

```ts
import initBaseTypes from '@alexey-gara/ag-base-types';

const helpers = {} as Global;
initBaseTypes(helpers);

const byte: uint8 = helpers.asUInt8(200);
```

## What the library provides

- Narrowed aliases for integer, numeric, angle, color, ratio, opacity, and percentage values.
- Safe conversion and arithmetic helpers such as `asUInt8`, `plusUInt8`, `asDegrees180`, `asColorRGBA`, and `multiplyRatio`.
- Optional overflow or invalid-input callbacks, or a `true` argument to throw an error.
- Shared utility helpers for defined values, functions, arrays, and defaults.

The exact set of exported aliases and helper signatures is documented in [`global.d.ts`](./global.d.ts).

### About the numeric aliases

The numeric aliases are TypeScript literal unions containing representative values and boundaries. They do not model every possible number in their documented mathematical ranges. For example, `uint8` is not identical to all integers from 0 through 255. Use the conversion helpers to validate and normalize arbitrary `number` values before treating them as one of these aliases.

The runtime helpers accept JavaScript numbers, including fractional values where appropriate. Integer conversions truncate toward zero and normalize to their documented bounds. Angle helpers normalize non-finite inputs to `0` in their default flow.

`Empty` includes `null`, `undefined`, `0`, and `''`. `asDefault` returns the fallback for these values, `NaN`, and both infinities.

## Use as a dependency in another TypeScript project

Add the package to the consuming project's runtime dependencies, then import it from an application entry point and initialize it:

```bash
pnpm add @alexey-gara/ag-base-types
```

```ts
import initBaseTypes from '@alexey-gara/ag-base-types';

initBaseTypes(globalThis);

const percent: percent = asPercent(42.5);
```

The package's declarations bring in `global.d.ts` through a declaration reference, so the aliases and helper signatures are available to TypeScript after the package is imported. The consuming project does not need to copy the declarations or extend this package's `tsconfig.json`.

## Development

This repository's TypeScript configuration extends `@alexey-gara/ag-eslint-ts/tsconfig.json`. Build configurations extend the repository configuration, so the shared TypeScript rules remain in force for both module builds.

ESLint runs the dependency's flat configuration from `eslint.config.mjs`; the lint script explicitly enables flat-config mode for the pinned ESLint 8 CLI. The legacy `.eslintrc.cjs` is retained only for editor integrations that still require it.

```bash
pnpm install --frozen-lockfile
pnpm type-check
pnpm lint
pnpm test:coverage
pnpm build
pnpm smoke
pnpm verify
```

`pnpm verify` checks TypeScript, applies the shared ESLint rules, runs Jest with 100% statement/branch/function/line coverage thresholds, builds both module formats, packs the npm artifact, and exercises CommonJS, ESM, TypeScript CommonJS, TypeScript ESM, and classic TypeScript module resolution.

`pnpm type-check:declarations` checks `global.d.ts` with `skipLibCheck: false`. The test and build commands run this check, and the smoke checks validate the packed declarations as a consumer would.

## Releases and npm publishing

The `verify` GitHub Actions workflow runs for pushes to `main` and `develop`, pull requests, and reusable `workflow_call`s. The `publish npm package` workflow runs after a GitHub Release is published, calls `verify`, builds the package, and publishes it using GitHub OIDC. npm generates provenance when the source repository is public; this GitHub repository is currently private, so npm will omit provenance until the repository is made public.

If the package is not yet present on npm, publish its initial version once from a trusted local session. Then configure npm Trusted Publishing for `@alexey-gara/ag-base-types` with:

- GitHub owner/repository: `AlexeyGara/ag-base-types`
- Workflow file: `publish.yml`
- Environment: none

Create a GitHub Release whose tag matches the package version in `package.json`. The workflow publishes that version to npm; increment the package version before creating each later release. Complete the first OIDC publish soon after configuring the trusted publisher because npm expires an unvalidated publisher configuration after two days.

## License

[MIT](./LICENSE)
