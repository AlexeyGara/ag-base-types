// Packs the library (prepack runs the build) and checks its CJS, ESM, and TypeScript entry points.
// Uses a temporary npm cache and consumer install tree, then removes both.
// Run with `pnpm smoke` or as part of `pnpm verify`.

import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'ag-base-types-smoke-'));
const fixturesRoot = path.join(projectRoot, 'test/smoke/fixtures');

try {
	execFileSync('npm', [
		'pack',
		'--pack-destination',
		tempRoot
	], {
		cwd: projectRoot,
		env: {
			...process.env,
			npm_config_cache: path.join(tempRoot, 'npm-cache')
		},
		stdio: 'inherit'
	});
	const archiveName = (await readdir(tempRoot)).find((entry) => entry.endsWith('.tgz'));
	if(!archiveName) {
		throw new Error('npm pack did not produce a package archive.');
	}
	const archive = path.join(tempRoot, archiveName);
	const packageRoot = path.join(tempRoot, 'node_modules/@alexey-gara/ag-base-types');
	await mkdir(packageRoot, { recursive: true });
	execFileSync('tar', ['-xzf', archive, '-C', packageRoot, '--strip-components=1']);

	for(const fixture of ['consumer.cjs', 'consumer.mjs', 'consumer.cts', 'consumer.mts', 'consumer.legacy.ts']) {
		await cp(path.join(fixturesRoot, fixture), path.join(tempRoot, fixture));
	}

	execFileSync(process.execPath, ['consumer.cjs'], { cwd: tempRoot, stdio: 'inherit' });
	execFileSync(process.execPath, ['consumer.mjs'], { cwd: tempRoot, stdio: 'inherit' });

	const compiler = path.join(projectRoot, 'node_modules/typescript/bin/tsc');
	execFileSync(process.execPath, [
		compiler,
		'--noEmit',
		'--strict',
		'--skipLibCheck',
		'--target',
		'ES2020',
		'--module',
		'NodeNext',
		'--moduleResolution',
		'NodeNext',
		'consumer.cts',
		'consumer.mts'
	], { cwd: tempRoot, stdio: 'inherit' });
	execFileSync(process.execPath, [
		compiler,
		'--noEmit',
		'--strict',
		'--skipLibCheck',
		'--target',
		'ES2020',
		'--module',
		'ESNext',
		'--moduleResolution',
		'node',
		'consumer.legacy.ts'
	], { cwd: tempRoot, stdio: 'inherit' });

	console.log('Package smoke checks passed: CommonJS, ESM, TypeScript CommonJS, TypeScript ESM, and legacy TypeScript resolution.');
} finally {
	await rm(tempRoot, { recursive: true, force: true });
}
