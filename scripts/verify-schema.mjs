// Verifies JSON-LD @graph payloads emitted by src/lib/schema.ts across /, /projects, and all /projects/[slug].
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const PROJECTS_DIR = path.join(SRC_DIR, 'projects');

const moduleCache = new Map();

function resolveTsFile(specifier, fromFile) {
	let basePath;
	if (specifier.startsWith('@/')) {
		basePath = path.join(SRC_DIR, specifier.slice(2));
	} else if (specifier.startsWith('.')) {
		basePath = path.resolve(path.dirname(fromFile), specifier);
	} else {
		throw new Error(
			`Unsupported external import "${specifier}" from ${fromFile}`
		);
	}

	const candidates = [
		basePath,
		`${basePath}.ts`,
		`${basePath}.tsx`,
		path.join(basePath, 'index.ts'),
	];
	for (const candidate of candidates) {
		if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
			return candidate;
		}
	}
	throw new Error(`Unable to resolve "${specifier}" from ${fromFile}`);
}

function loadTsModule(filePath) {
	if (moduleCache.has(filePath)) {
		return moduleCache.get(filePath).exports;
	}
	const source = fs.readFileSync(filePath, 'utf8');
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2020,
		},
	});
	const moduleObj = { exports: {} };
	moduleCache.set(filePath, moduleObj);
	const localRequire = specifier =>
		loadTsModule(resolveTsFile(specifier, filePath));
	const wrapped = `(function (exports, require, module) {\n${outputText}\n})`;
	const fn = vm.runInThisContext(wrapped, { filename: filePath });
	fn(moduleObj.exports, localRequire, moduleObj);
	return moduleObj.exports;
}

function loadAllProjects() {
	return fs
		.readdirSync(PROJECTS_DIR)
		.filter(f => f.endsWith('.json'))
		.sort()
		.map(file => {
			const slug = file.replace(/\.json$/, '');
			const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf8');
			return { slug, ...JSON.parse(raw) };
		});
}

function collectIdReferences(value, refs = []) {
	if (Array.isArray(value)) {
		for (const item of value) collectIdReferences(item, refs);
		return refs;
	}
	if (value && typeof value === 'object') {
		const keys = Object.keys(value);
		if (
			keys.length === 1 &&
			keys[0] === '@id' &&
			typeof value['@id'] === 'string'
		) {
			refs.push(value['@id']);
			return refs;
		}
		for (const [key, val] of Object.entries(value)) {
			if (key === '@id') continue;
			collectIdReferences(val, refs);
		}
	}
	return refs;
}

function assertValidGraph(label, jsonLd) {
	assert.equal(jsonLd['@context'], 'https://schema.org', `${label}: @context`);
	assert.ok(
		Array.isArray(jsonLd['@graph']),
		`${label}: @graph must be an array`
	);

	const definedIds = new Set();
	for (const node of jsonLd['@graph']) {
		assert.ok(
			node && typeof node === 'object',
			`${label}: node must be object`
		);
		if (typeof node['@id'] === 'string') {
			assert.ok(
				!definedIds.has(node['@id']),
				`${label}: duplicate @id "${node['@id']}"`
			);
			definedIds.add(node['@id']);
		}
	}

	const refs = [];
	for (const node of jsonLd['@graph']) {
		collectIdReferences(node, refs);
	}
	const dangling = refs.filter(id => !definedIds.has(id));
	assert.deepEqual(
		dangling,
		[],
		`${label}: dangling @id references: ${dangling.join(', ')}`
	);
}

const { SITE_URL, profile } = loadTsModule(path.join(SRC_DIR, 'data/site.ts'));
const { buildHomeJsonLd, buildProjectsJsonLd, buildProjectDetailJsonLd } =
	loadTsModule(path.join(SRC_DIR, 'lib/schema.ts'));

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const projects = loadAllProjects();
assert.ok(projects.length > 0, 'Expected at least one project JSON file');

// 1. Validate home route (/)
const homeJsonLd = buildHomeJsonLd(`${profile.name} | Portfolio`);
assertValidGraph('/', homeJsonLd);

const profilePage = homeJsonLd['@graph'].find(
	n => n['@type'] === 'ProfilePage'
);
assert.ok(profilePage, '/: ProfilePage node missing');
assert.equal(
	profilePage.dateCreated,
	undefined,
	'/: ProfilePage must not emit hard-coded dateCreated'
);
assert.equal(
	profilePage.dateModified,
	undefined,
	'/: ProfilePage must not emit hard-coded dateModified'
);

const articles = homeJsonLd['@graph'].filter(
	n => n['@type'] === 'ScholarlyArticle'
);
assert.ok(articles.length >= 1, '/: expected at least one ScholarlyArticle');
for (const article of articles) {
	assert.equal(
		article.isPartOf?.['@type'],
		'PublicationVolume',
		`/: ScholarlyArticle "${article.name}" isPartOf must be PublicationVolume`
	);
	assert.notEqual(
		article.isPartOf?.['@type'],
		'PublicationEvent',
		'/: ScholarlyArticle must not use PublicationEvent'
	);
}

const eros = articles.find(a => String(a.name).startsWith('EROS:'));
assert.ok(eros, '/: EROS ScholarlyArticle missing');
assert.equal(
	eros.datePublished,
	undefined,
	'/: EROS must not emit unbacked datePublished'
);
assert.ok(Array.isArray(eros.author), '/: EROS author must be an array');
assert.equal(eros.author.length, 4, '/: EROS must list all 4 authors');
assert.deepEqual(eros.author, [
	{ '@type': 'Person', name: 'Joykirat Singh' },
	{ '@type': 'Person', name: 'Sehban Fazili' },
	{ '@id': PERSON_ID },
	{ '@type': 'Person', name: 'Md. Shad Akhtar' },
]);

// 2. Validate projects index route (/projects)
const projectsJsonLd = buildProjectsJsonLd(
	projects,
	'Projects | Rohan Jain',
	'Projects index'
);
assertValidGraph('/projects', projectsJsonLd);

const projectsPerson = projectsJsonLd['@graph'].find(
	n => n['@id'] === PERSON_ID
);
assert.ok(projectsPerson, '/projects: compact Person node missing');
assert.equal(
	projectsPerson.mainEntityOfPage,
	undefined,
	'/projects: compact Person node must not emit mainEntityOfPage'
);

// 3. Validate every project detail route (/projects/[slug])
const projectMap = new Map(projects.map(p => [p.slug, p]));
for (const project of projects) {
	const route = `/projects/${project.slug}`;
	const detailJsonLd = buildProjectDetailJsonLd(project);
	assertValidGraph(route, detailJsonLd);

	const webSiteNode = detailJsonLd['@graph'].find(n => n['@id'] === WEBSITE_ID);
	assert.ok(webSiteNode, `${route}: WebSite node missing`);

	const personNode = detailJsonLd['@graph'].find(n => n['@id'] === PERSON_ID);
	assert.ok(personNode, `${route}: compact Person node missing`);
	assert.equal(
		personNode.mainEntityOfPage,
		undefined,
		`${route}: compact Person node must not emit mainEntityOfPage`
	);

	const workNode = detailJsonLd['@graph'].find(
		n => n['@type'] === 'SoftwareSourceCode' || n['@type'] === 'CreativeWork'
	);
	assert.ok(workNode, `${route}: workNode missing`);
	assert.deepEqual(
		workNode.author,
		{ '@id': PERSON_ID },
		`${route}: workNode.author must reference PERSON_ID`
	);
	assert.deepEqual(
		workNode.isPartOf,
		{ '@id': WEBSITE_ID },
		`${route}: workNode.isPartOf must reference WEBSITE_ID`
	);

	if (workNode['@type'] === 'SoftwareSourceCode') {
		assert.ok(
			typeof workNode.codeRepository === 'string' &&
				workNode.codeRepository.length > 0,
			`${route}: SoftwareSourceCode must include codeRepository`
		);
		if (workNode.programmingLanguage !== undefined) {
			assert.ok(
				Array.isArray(workNode.programmingLanguage) &&
					workNode.programmingLanguage.length > 0 &&
					workNode.programmingLanguage.every(
						lang => typeof lang === 'string' && lang.length > 0
					),
				`${route}: SoftwareSourceCode programmingLanguage must be a non-empty string array when present`
			);
		}
	}
	if (workNode.dateCreated !== undefined) {
		assert.match(
			String(workNode.dateCreated),
			/^\d{4}$/,
			`${route}: dateCreated must be a 4-digit year`
		);
	}
}

// Specific project edge-case assertions
const binocularWork = buildProjectDetailJsonLd(projectMap.get('binocular'))[
	'@graph'
].find(n => n['@type'] === 'SoftwareSourceCode');
assert.equal(
	binocularWork.programmingLanguage,
	undefined,
	'/projects/binocular: must not emit unbacked programmingLanguage'
);
assert.equal(binocularWork.dateCreated, '2026');

const colorswitchWork = buildProjectDetailJsonLd(projectMap.get('colorswitch'))[
	'@graph'
].find(n => n['@type'] === 'SoftwareSourceCode');
assert.deepEqual(colorswitchWork.programmingLanguage, ['Java']);

const styraWork = buildProjectDetailJsonLd(projectMap.get('styra'))[
	'@graph'
].find(n => n['@type'] === 'SoftwareSourceCode');
assert.deepEqual(styraWork.programmingLanguage, ['JavaScript', 'Python']);

const railtecWork = buildProjectDetailJsonLd(projectMap.get('railtec'))[
	'@graph'
].find(n => n['@type'] === 'CreativeWork');
assert.equal(railtecWork.dateCreated, '2026');

const ifindWork = buildProjectDetailJsonLd(projectMap.get('ifind'))[
	'@graph'
].find(n => n['@type'] === 'CreativeWork');
assert.equal(
	ifindWork.dateCreated,
	undefined,
	'/projects/ifind: placeholder year must not emit dateCreated'
);

process.stdout.write(
	`Verified JSON-LD graphs for /, /projects, and ${projects.length} project routes.\n`
);
