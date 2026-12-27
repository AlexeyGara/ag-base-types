# Changelog

Release dates use UTC. Each version links to its GitHub release.

## [Unreleased](https://github.com/AlexeyGara/ag-base-types/compare/v3.0.1...develop)

## [3.0.1](https://github.com/AlexeyGara/ag-base-types/releases/tag/v3.0.1) — 2026-12-27

- Restored all 102 pre-v3 helper links on GitHub Pages. URLs such as `functions/asInt8.html` now redirect to the corresponding method on the [`Global` interface](https://alexeygara.github.io/ag-base-types/interfaces/Global.html).

[Changes in #19](https://github.com/AlexeyGara/ag-base-types/pull/19)

## [3.0.0](https://github.com/AlexeyGara/ag-base-types/releases/tag/v3.0.0) — 2026-12-26

- **Breaking TypeScript change** — the main entry point keeps types global and exposes helpers on the object returned by `init`. Import `@alexey-gara/ag-base-types/register` before calling global functions. Manual `init(globalThis)` still works at runtime.
- Added isolated package checks for local helpers, type-only imports and global registration.

[Changes in #16](https://github.com/AlexeyGara/ag-base-types/pull/16)

## [2.1.0](https://github.com/AlexeyGara/ag-base-types/releases/tag/v2.1.0) — 2026-12-24

- Expanded `numberZeroOrMore` to accept all `ratio` and `percent` values.
- Moved ESLint and Prettier hoisting and pre/post script settings to `pnpm-workspace.yaml`. npm no longer warns about these pnpm options during publication.
- Isolated `npm pack` from the configuration variables pnpm injects into smoke tests.
- Explicitly blocked the `unrs-resolver@1.11.1` postinstall script in pnpm. This clears the install warning for that version while keeping warnings for future versions.
- Added this changelog to the repository and the npm package.

[Changes in #11](https://github.com/AlexeyGara/ag-base-types/pull/11) · [#12](https://github.com/AlexeyGara/ag-base-types/pull/12) · [#13](https://github.com/AlexeyGara/ag-base-types/pull/13)

## [2.0.1](https://github.com/AlexeyGara/ag-base-types/releases/tag/v2.0.1) — 2026-12-23

- Updated the README with npm and license badges, feature examples, and a direct link to the [API reference](https://alexeygara.github.io/ag-base-types/).
- Changed `repository.url` to the canonical `git+https` form so npm accepts it without rewriting it. The runtime and TypeScript declarations stayed the same.

[Changes in #9](https://github.com/AlexeyGara/ag-base-types/pull/9) · [Release #10](https://github.com/AlexeyGara/ag-base-types/pull/10)

## [2.0.0](https://github.com/AlexeyGara/ag-base-types/releases/tag/v2.0.0) — 2026-12-22

### Breaking changes

- Narrowed the literal unions for integers, ratios, percentages, and positive numbers. This also affects aliases such as `alpha` and packed colors that include integer types. Explicit RGB, ARGB, and RGBA constants remain available.
- Replaced `0.001` with `0.1` in `degrees180` and `degrees360`. Added `1` and `-1` to `degrees180`.

Runtime ranges and conversions stayed the same. For assignments and comparisons that no longer compile, use the matching helper, such as `asUInt8(9)` or `asAlpha(0.4)`. The [migration guide](https://github.com/AlexeyGara/ag-base-types/blob/v2.0.0/README.md#migrating-from-1x-to-20) lists all affected literals. Package smoke tests now cover the new types and migration examples.

[Changes in #7](https://github.com/AlexeyGara/ag-base-types/pull/7) · [Release #8](https://github.com/AlexeyGara/ag-base-types/pull/8)

## [1.0.1](https://github.com/AlexeyGara/ag-base-types/releases/tag/v1.0.1) — 2026-12-22

- Switched npm publishing to GitHub Actions OIDC through Trusted Publishing, removed the bootstrap token from the workflow, and documented the publisher configuration.

[Changes in #5](https://github.com/AlexeyGara/ag-base-types/pull/5) · [Release #6](https://github.com/AlexeyGara/ag-base-types/pull/6)

## [1.0.0](https://github.com/AlexeyGara/ag-base-types/releases/tag/v1.0.0) — 2026-12-21

### First stable release

- Shipped CommonJS and ESM builds with TypeScript declarations for both module formats. Added the README, MIT license, 100% Jest coverage thresholds, and tests for the packed npm artifact. [#1](https://github.com/AlexeyGara/ag-base-types/pull/1)
- Defined `Empty` as `null | undefined | 0 | ''` and aligned the value guards and fallback behavior. Added strict checks for `global.d.ts` before tests and builds. [#2](https://github.com/AlexeyGara/ag-base-types/pull/2)
- Added optional global registration through `/register` alongside explicit initialization. Distinguished `Something`, `Defined`, `EmptyObject`, and `PlainObject`. Expanded consumer checks and automated API documentation builds with TypeDoc and GitHub Pages. [#3](https://github.com/AlexeyGara/ag-base-types/pull/3)
- Released the package with helpers for bounded integers, angles, colors, ratios, percentages, and common value checks. [Release #4](https://github.com/AlexeyGara/ag-base-types/pull/4)
