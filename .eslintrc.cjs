/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Types-and-Utils
 * File: .eslintrc.cjs
 * Path:
 * Author: alexeygara
 * Last modified: 2026-04-25 01:18
 */

module.exports = {
	extends: [
		require.resolve('@alexey-gara/ag-eslint-ts')
	],
	parserOptions: {
		tsconfigRootDir: __dirname,
	},
	root: true,
	rules: {
		// your custom rules here
	}
};