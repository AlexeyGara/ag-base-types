// Restore the pre-v3 functions/*.html links after TypeDoc renders the Global interface.
// Run with `pnpm run docs`. Fail the build if a method's target anchor is missing.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ReflectionKind, Renderer } from 'typedoc';

export function load({ renderer }) {
	renderer.on(Renderer.EVENT_END, ({ outputDirectory, project }) => {
		const helpers = project.getChildByName('Global');
		const methods = helpers?.getChildrenByKind(ReflectionKind.Method);
		if(!methods?.length) throw new Error('No Global methods found for helper redirects.');

		const page = renderer.router.getFullUrl(helpers);
		const html = readFileSync(join(outputDirectory, page), 'utf8');
		const directory = join(outputDirectory, 'functions');
		mkdirSync(directory, { recursive: true });

		for(const method of methods) {
			const anchor = renderer.router.getAnchor(method);
			if(!anchor || !html.includes(`id="${anchor}"`)) {
				throw new Error(`Missing anchor for Global.${method.name} in ${page}`);
			}

			const target = `../${page}#${anchor}`;
			writeFileSync(join(directory, `${method.name}.html`), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${target}">
<title>Global.${method.name}</title>
<a href="${target}">Global.${method.name}</a>
</html>
`);
		}
	});
}
