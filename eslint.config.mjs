// Loads the shared flat ESLint rules for this package.
// Run with `pnpm lint` or `pnpm lint:fix`.

/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Types-and-Utils
 * File: eslint.config.mjs
 * Path:
 * Author: alexeygara
 * Last modified: 2026-04-25 01:18
 */

import agConfig from '@alexey-gara/ag-eslint-ts';

export default [
	{
		ignores: [
			'types/**',
			'build/**',
			'dist/**',
			'test/smoke/fixtures/**'
		]
	},
	...agConfig,
	{
		rules: {
			// Preserve the repository's existing formatting while applying the shared lint rules.
			'prettier/prettier': 'off'
		}
	}
];
