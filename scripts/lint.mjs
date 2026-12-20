// Runs ESLint with the shared flat configuration over the repository.
// Forwards CLI options and enables flat-config mode for the child process.
// Run with `pnpm lint` or `pnpm lint:fix`.

import { spawnSync } from 'node:child_process';

const result = spawnSync('eslint', ['.', ...process.argv.slice(2)], {
	env: {
		...process.env,
		ESLINT_USE_FLAT_CONFIG: 'true'
	},
	stdio: 'inherit'
});

if(result.error) {
	console.error(result.error.message);
	process.exit(1);
}

process.exit(result.status ?? 1);
