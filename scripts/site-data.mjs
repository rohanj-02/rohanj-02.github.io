// Shared by the scripts that write public/ files before each build.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const SITE_DATA_PATH = path.join(process.cwd(), 'src/data/site.ts');

function isPlaceholder(value) {
	return typeof value === 'string' && value.trim().startsWith('TODO');
}

/** Collapses whitespace; empty for missing text and TODO placeholders. */
export function cleanText(value) {
	if (!value || isPlaceholder(value)) return '';
	return String(value).replace(/\s+/g, ' ').trim();
}

/** The exports of src/data/site.ts. */
export function loadSiteData() {
	const source = fs.readFileSync(SITE_DATA_PATH, 'utf8');
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2020,
		},
	});
	const moduleObj = { exports: {} };
	vm.runInNewContext(outputText, {
		module: moduleObj,
		exports: moduleObj.exports,
		process,
	});
	return moduleObj.exports;
}
