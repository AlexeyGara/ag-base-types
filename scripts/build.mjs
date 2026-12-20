// Compiles the CJS and ESM builds from the two tsconfig.build.*.json files.
// Recreates dist/, writes both outputs, and adds Node-compatible extensions to ESM imports.
// Run with `pnpm build`; npm packaging also invokes it through `prepack`.

import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const compiler = path.join(projectRoot, 'node_modules/typescript/bin/tsc');

await rm(path.join(projectRoot, 'dist'), { recursive: true, force: true });

for(const config of ['tsconfig.build.cjs.json', 'tsconfig.build.esm.json']) {
	const result = spawnSync(process.execPath, [compiler, '-p', config], {
		cwd: projectRoot,
		stdio: 'inherit'
	});

	if(result.error) {
		throw result.error;
	}
	if(result.status !== 0) {
		process.exit(result.status ?? 1);
	}
}

const esmRoot = path.join(projectRoot, 'dist/esm');
await writeFile(path.join(esmRoot, 'package.json'), '{"type":"module"}\n');

async function addNodeExtensions(directory) {
	for(const entry of await readdir(directory, { withFileTypes: true })) {
		const entryPath = path.join(directory, entry.name);
		if(entry.isDirectory()) {
			await addNodeExtensions(entryPath);
			continue;
		}
		if(!entry.isFile() || path.extname(entry.name) !== '.js') {
			continue;
		}

		const source = await readFile(entryPath, 'utf8');
		const withExtensions = source.replace(
			/(\b(?:from\s*|import\s*)["'])(\.\.?\/[^"']+)(["'])/g,
			(_match, prefix, specifier, suffix) => path.extname(specifier)
				? `${prefix}${specifier}${suffix}`
				: `${prefix}${specifier}.js${suffix}`
		);
		await writeFile(entryPath, withExtensions);
	}
}

await addNodeExtensions(esmRoot);
