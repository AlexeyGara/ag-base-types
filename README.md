# ag-base-types

<p align="left">
Reusable TypeScript base types and runtime helpers for bounded integers, numeric values, angles, colors, ratios, percentages, and common value checks.
</p>

<p align="left">
  <a href="https://www.npmjs.com/package/@alexey-gara/ag-base-types">
    <img src="https://img.shields.io/npm/v/@alexey-gara/ag-base-types" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/@alexey-gara/ag-base-types">
    <img src="https://img.shields.io/npm/dm/@alexey-gara/ag-base-types" alt="npm downloads" />
  </a>
  <a href="https://github.com/AlexeyGara/ag-base-types/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/AlexeyGara/ag-base-types" alt="license" />
  </a>
</p>

The package supports CommonJS and ESM. Both entry points make the types available throughout a TypeScript project. The main entry point provides helpers through the object returned by `init`. Import `@alexey-gara/ag-base-types/register` to install and declare global functions.

---

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🧩 TypeScript aliases</strong><br>
      Use <code>uint8</code>, <code>degrees180</code>, and <code>colorRGB</code> across your project without per-file imports.
    </td>
    <td width="50%" valign="top">
      <strong>📦 Zero runtime dependencies</strong><br>
      Load types alone, attach helpers to an object with <code>init({})</code>, or register them globally.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <strong>🔢 Bounded integers</strong><br>
      Clamp results, throw on overflow, or use a callback.<br>
      <code>asUInt8(300)</code> → <code>255</code>
    </td>
    <td valign="top">
      <strong>🧭 Angle normalization</strong><br>
      Wrap angles in degrees or radians.<br>
      <code>asDegrees360(-90)</code> → <code>270</code>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <strong>🎨 Packed colors</strong><br>
      Convert RGB colors to and from ARGB and RGBA.<br>
      <code>colorToRGBA(0, 0.5)</code> → <code>0x00000080</code>
    </td>
    <td valign="top">
      <strong>🎚️ Ratios and percentages</strong><br>
      Keep ratios, opacity, and percentages in range.<br>
      <code>asPercent(125)</code> → <code>100</code>
    </td>
  </tr>
</table>

📖 **[Browse the API reference →](https://alexeygara.github.io/ag-base-types/)**

---

## Install

```bash
npm install @alexey-gara/ag-base-types
```

Or with pnpm:

```bash
pnpm add @alexey-gara/ag-base-types
```

The package requires Node.js 18 or newer. It has no runtime dependencies.

## Choose how to load the helpers

Use the main entry point to control where and when the helpers are installed. Use `/register` to install them globally as soon as the import runs.

### ESM initializer

```ts
import init from '@alexey-gara/ag-base-types';

const helpers = init({});
const byte: uint8 = helpers.asUInt8(300); // 255
const angle = helpers.asDegrees360(-90); // 270
```

ESM also exposes the named export `import { init } from '@alexey-gara/ag-base-types'`.

### CommonJS initializer

```js
const init = require('@alexey-gara/ag-base-types');

const helpers = init({});
console.log(helpers.asUInt8(300)); // 255
```

In a TypeScript CommonJS project or a `.cts` file, use `import = require`.

```ts
import init = require('@alexey-gara/ag-base-types');

const helpers = init({ name: 'my-app' });
const byte: uint8 = helpers.asUInt8(200);
```

The initializer returns the same object with the helpers attached. When initialized, the library also installs missing `first()` and `last()` methods on `Array.prototype` for `extArray`.

### Global runtime functions

Import the registration entry point before any code that calls the globals. TypeScript sees the global functions throughout the compilation, including other files in the same project. At runtime the import must execute before the first call.

```ts
import '@alexey-gara/ag-base-types/register';

const percent: percent = asPercent(42.5);
```

In an ESM JavaScript file use the same import. In CommonJS JavaScript use `require('@alexey-gara/ag-base-types/register')`. Calling `init(globalThis)` manually still installs the functions at runtime. TypeScript exposes them on the returned object (`const helpers = init(globalThis)`). Only the `/register` entry point supplies global function declarations.

### Global TypeScript declarations only

Use `import type {} from '@alexey-gara/ag-base-types'` to load global types without running JavaScript. You can also add the package to the consuming project's `tsconfig.json`.

```json
{
  "compilerOptions": {
    "types": ["@alexey-gara/ag-base-types"]
  }
}
```

Keep any other entries you already have in `types`, such as `node`. This form lets you use types like `uint8` or `PlainObject` immediately. Both forms leave bare helper names such as `asUInt8` undeclared.

The package provides separate declarations for NodeNext ESM and CommonJS and a fallback for classic Node resolution. The consuming project keeps its own TypeScript and ESLint settings.

## What the library provides

- Narrowed aliases for integer, numeric, angle, color, ratio, opacity, and percentage values.
- Safe conversion and arithmetic helpers such as `asUInt8`, `plusUInt8`, `asDegrees180`, `asColorRGBA`, and `multiplyRatio`.
- Optional overflow or invalid-input callbacks, or a `true` argument to throw an error.
- Shared utility helpers for defined values, functions, arrays, and defaults.

See the [generated API reference](https://alexeygara.github.io/ag-base-types/) for the latest stable release or [`global.d.ts`](./global.d.ts) for the current source.
All helpers are documented on the [`Global` interface](https://alexeygara.github.io/ag-base-types/interfaces/Global.html). Use the permalink next to a method name to link directly to it, for example [`asInt8`](https://alexeygara.github.io/ag-base-types/interfaces/Global.html#asint8) or [`plusUInt`](https://alexeygara.github.io/ag-base-types/interfaces/Global.html#plusuint).

`Something` accepts strings, booleans, numbers, and objects. `Defined` also accepts symbols and bigints. Both exclude null and undefined. `EmptyObject` is an object without property values. `PlainObject` accepts string-keyed records of JSON-shaped values, including nested records and arrays.

### About the numeric aliases

The numeric aliases are TypeScript literal unions containing representative values and boundaries. They do not model every possible number in their documented mathematical ranges. For example, `uint8` is not identical to all integers from 0 through 255. Use the conversion helpers to validate and normalize arbitrary `number` values before treating them as one of these aliases.

The runtime helpers accept JavaScript numbers, including fractional values where appropriate. Integer conversions truncate toward zero and normalize to their documented bounds. Angle helpers normalize non-finite inputs to `0` in their default flow.

`Empty` includes `null`, `undefined`, `0`, and `''`. `asDefault` returns the fallback for these values, `NaN`, and both infinities.

### Migrating from 2.x to 3.0

Types such as `uint` and `ratio` remain global. If a call like `plusUInt(1, 1)` now reports TS2304, choose the form that matches how you initialize the library.

- With `const api = init({})`, call `api.plusUInt(1, 1)`.
- With `init(globalThis)`, use the returned object or switch to `import '@alexey-gara/ag-base-types/register'` in the application entry point.
- If you already import `@alexey-gara/ag-base-types/register`, existing global calls keep working.

### Migrating from 1.x to 2.0

Version 2 changes which numeric literals TypeScript accepts directly. Runtime ranges and conversions stay the same. If an assignment or function argument fails to compile, use the conversion helper for the target type.

| Affected types | Removed literals | Example replacement |
| --- | --- | --- |
| `pint8`, `uint4` and wider integer types | `9` | `asUInt8(9)` for a byte |
| `int8` and wider signed types | `-9`, `-11`, `-12`, `-13`, `-14` | `asInt8(-11)` |
| `degrees180`, `degrees360`, `degrees` | `0.001` | `asDegrees360(0.001)` |
| `ratio`, `alpha` | `0.4`, `0.6` | `asAlpha(0.4)` |
| `percent`, `alpha100` | `2` | `asPercent(2)` |
| `numberMoreZero`, `numberZeroOrMore` | `10000`, `100000` | `asGreater0(10000)` |

These changes also apply to types that include the affected unions. For example, `colorRGB`, `colorARGB` and `colorRGBA` inherit the integer changes. The explicit color constants remain available. Both normalized degree types now accept `0.1`, and `degrees180` also accepts `1` and `-1`.

For equality checks against a removed literal, compare with a value of the same type.

```ts
import '@alexey-gara/ag-base-types/register';

const opacity: alpha = asAlpha(0.4);
const dimBlue: colorRGB = asColorRGB(0x000009);
function isDimBlue(color: colorRGB): boolean {
  return color === dimBlue;
}
```

## Development

This repository builds with TypeScript 5.9 and extends `@alexey-gara/ag-eslint-ts/tsconfig.v5.json`. Both build configurations inherit these rules. ESLint uses the dependency's flat configuration with this repository's formatting preference.

```bash
pnpm install --frozen-lockfile
pnpm type-check
pnpm lint
pnpm test:coverage
pnpm build
pnpm smoke
pnpm run docs
pnpm verify
```

`pnpm verify` checks TypeScript, runs ESLint and Jest with 100% coverage thresholds, builds both module formats, and tests the actual npm tarball. Smoke checks compile separate TypeScript projects for local and registered use. They check every global type, reject leaked helper names and run every helper in both modes. TypeDoc builds the HTML API reference from `global.d.ts` into `build/docs` and fails the check if a declaration lacks documentation.

`pnpm type-check:declarations` checks `global.d.ts` and `types/global-helpers.d.ts` with `skipLibCheck: false`. The test and build commands run this check, and the smoke checks validate the packed declarations as a consumer would.

## Releases and npm publishing

See the [changelog](./CHANGELOG.md) for release notes and links to the merged pull requests.

`verify` runs on pushes to `main` and `develop`, on pull requests, and when called by another workflow. After a release is published, `publish.yml` verifies that the tag matches `v<version>` from `package.json` and that the tagged commit is on `main`. It publishes stable releases to npm under `latest` and prereleases under `next`. Stable releases also deploy the generated API reference to GitHub Pages.

The npm package uses [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for GitHub Actions. Its publisher must match `AlexeyGara/ag-base-types`, the `publish.yml` workflow, and an empty environment name, with `npm publish` permitted. The workflow authenticates through OIDC using its `id-token: write` permission.

GitHub Pages uses **GitHub Actions** as its source. The `github-pages` environment must allow the release tag to deploy the API reference.

When bumping the package version, move the unreleased changes under the new version in `CHANGELOG.md` and update the comparison link. Open a release PR from `develop` into `main` and wait for `verify`. After the PR merges, publish a GitHub Release on that commit with the matching `v<version>` tag.

## License

[MIT](./LICENSE)
