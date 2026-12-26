// Pack the library and check all helper signatures with and without global registration.
// Uses isolated runtime and TypeScript consumers in a temporary directory, removed after the run.
// Run with `pnpm smoke` or as part of `pnpm verify`.

import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';
import ts from 'typescript';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'ag-base-types-smoke-'));
const fixturesRoot = path.join(projectRoot, 'test/smoke/fixtures');

try {
	// pnpm exports its own settings as npm_config_* when it runs a script.
	// Let npm pack read its own config just as the standalone publish step does.
	const packEnv = Object.fromEntries(
		Object.entries(process.env).filter(([key]) => !key.startsWith('npm_config_'))
	);
	packEnv.npm_config_cache = path.join(tempRoot, 'npm-cache');

	execFileSync('npm', [
		'pack',
		'--pack-destination',
		tempRoot
	], {
		cwd: projectRoot,
		env: packEnv,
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

	for(const fixture of await readdir(fixturesRoot)) {
		await cp(path.join(fixturesRoot, fixture), path.join(tempRoot, fixture));
	}

	const declarations = await readFile(path.join(packageRoot, 'global.d.ts'), 'utf8');
	const { statements } = ts.createSourceFile('global.d.ts', declarations, ts.ScriptTarget.ESNext, true);
	const helpers = statements.find((node) => ts.isInterfaceDeclaration(node) && node.name.text === 'Global');
	const functions = helpers.members.map(({ name }) => name.text);
	const functionNames = [...new Set(functions)].sort();
	const typeNames = statements
		.filter((statement) => ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement))
		.map(({ name, typeParameters }) => typeParameters?.length
			? `${name.text}<${Array(typeParameters.length).fill('never').join(', ')}>`
			: name.text);
	await writeFile(path.join(tempRoot, 'global-functions.json'), JSON.stringify(functionNames));
	await writeFile(path.join(tempRoot, 'ambient-probe.ts'), [
		'export type AllGlobalTypes = [',
		...typeNames.map((name) => `  ${name},`),
		'];',
	].join('\n'));

	// Keep the probes in separate TypeScript programs. One registration import affects every file.
	await writeFile(path.join(tempRoot, 'consumer-probe.ts'), [
		'type AssertNever<T extends never> = T;',
		'export type NoGlobalHelpers = AssertNever<keyof Global & keyof typeof globalThis>;',
		...functionNames.flatMap((name) => [
			'// @ts-expect-error Only /register declares a bare helper.',
			`export type Missing_${name} = typeof ${name};`,
		]),
	].join('\n'));
	await writeFile(path.join(tempRoot, 'register-probe.ts'), [
		'const helpers: Global = globalThis;',
		...functionNames.map((name) => `helpers.${name} satisfies typeof ${name};`),
		'export {};',
	].join('\n'));

	execFileSync(process.execPath, ['consumer.cjs'], { cwd: tempRoot, stdio: 'inherit' });
	execFileSync(process.execPath, ['consumer.mjs'], { cwd: tempRoot, stdio: 'inherit' });

	const compiler = path.join(projectRoot, 'node_modules/typescript/bin/tsc');
	const checkTypes = (fixture, module, resolution, ...args) =>
		execFileSync(process.execPath, [
			compiler,
			'--strict',
			'--noUncheckedSideEffectImports',
			'--target', 'ES2020',
			'--module', module,
			'--moduleResolution', resolution,
			'ambient-probe.ts',
			'ambient-types.ts',
			`${fixture}-probe.ts`,
			...args
		], { cwd: tempRoot, stdio: 'inherit' });

	for (const [source, output] of [['cts', 'cjs'], ['mts', 'mjs']]) {
		for (const fixture of ['consumer', 'register']) {
			checkTypes(fixture, 'NodeNext', 'NodeNext', '--outDir', 'compiled', `${fixture}.${source}`);
			execFileSync(process.execPath, [`compiled/${fixture}.${output}`], { cwd: tempRoot, stdio: 'inherit' });
		}
	}

	for (const fixture of ['consumer', 'register']) {
		checkTypes(fixture, 'ESNext', 'bundler', '--noEmit', `${fixture}.mts`);
		checkTypes(fixture, 'ESNext', 'node', '--noEmit', `${fixture}.legacy.ts`);
	}
	checkTypes('consumer', 'ESNext', 'bundler', '--noEmit', 'type-only.ts');
	checkTypes('consumer', 'NodeNext', 'NodeNext', '--noEmit', '--types', '@alexey-gara/ag-base-types');

	console.log(`Package smoke checks passed for ${functionNames.length} global functions and ${typeNames.length} global types.`);
} finally {
	await rm(tempRoot, { recursive: true, force: true });
}
