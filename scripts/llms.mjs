// Writes public/llms.txt from src/data/site.ts and src/projects/*.json before each build.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const ROOT = process.cwd();
const PROJECTS_DIR = path.join(ROOT, 'src/projects');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_DATA_PATH = path.join(ROOT, 'src/data/site.ts');

const RECENT_ORDER = [
	'binocular',
	'word-before-the-verdict',
	'expense-extractor',
	'railtec',
	'ifind',
];

const EARLIER_ORDER = [
	'thesnapfuel',
	'styra',
	'ser',
	'memboro',
	'resetmsm',
	'library',
	'colorswitch',
	'rummy',
	'pixels',
];

function isPlaceholder(value) {
	return typeof value === 'string' && value.trim().startsWith('TODO');
}

function cleanText(value) {
	if (!value || isPlaceholder(value)) return '';
	return String(value).replace(/\s+/g, ' ').trim();
}

function loadSiteData() {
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

function loadProjects() {
	const files = fs
		.readdirSync(PROJECTS_DIR)
		.filter(f => f.endsWith('.json'))
		.sort();

	const map = new Map();
	for (const file of files) {
		const slug = file.replace(/\.json$/, '');
		const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf8');
		let data;
		try {
			data = JSON.parse(raw);
		} catch (err) {
			throw new Error(`Failed to parse ${file}: ${err.message}`);
		}
		if (!data.name || typeof data.name !== 'string') {
			throw new Error(`Project file ${file} is missing a valid "name" field.`);
		}
		map.set(slug, { slug, ...data });
	}
	return map;
}

const { SITE_URL, RESUME_PATH, profile, socials, experience, publications } =
	loadSiteData();

const SITE = (process.env.SITE_URL || SITE_URL).replace(/\/+$/, '');

function formatProjectLine(project) {
	const summary = cleanText(project.summary) || cleanText(project.description);
	const tech =
		Array.isArray(project.technologies) && project.technologies.length > 0
			? ` (${project.technologies.join(', ')})`
			: '';
	return `- [${project.name}](${SITE}/projects/${project.slug}): ${summary}${tech}`;
}

function formatExperienceLine(role) {
	const points = (role.points || []).map(cleanText).filter(Boolean);
	const dates = cleanText(role.dates);
	const header = dates
		? `**${role.org}** — ${cleanText(role.title)} (${dates})`
		: `**${role.org}** — ${cleanText(role.title)}`;
	return points.length > 0
		? `- ${header}. ${points.join(' ')}`
		: `- ${header}.`;
}

const projectMap = loadProjects();
const allSlugs = Array.from(projectMap.keys());
const known = new Set([...RECENT_ORDER, ...EARLIER_ORDER]);
const extraSlugs = allSlugs.filter(s => !known.has(s)).sort();

const recentProjects = [...RECENT_ORDER, ...extraSlugs]
	.map(s => projectMap.get(s))
	.filter(Boolean);
const earlierProjects = EARLIER_ORDER.map(s => projectMap.get(s)).filter(
	Boolean
);

const resumeFile = RESUME_PATH.replace(/^\/+/, '');
const hasResume = fs.existsSync(path.join(PUBLIC_DIR, resumeFile));
const hasSerPaper = fs.existsSync(
	path.join(PUBLIC_DIR, 'docs', 'SER_Paper.pdf')
);

const documentLines = [];
for (const pub of publications) {
	const [primaryLink, ...otherLinks] = pub.links || [];
	if (primaryLink) {
		documentLines.push(
			`- [${pub.title} (${pub.venue})](${primaryLink.href}): Co-authored by ${pub.authors}. ${cleanText(pub.summary)}`
		);
	}
	for (const link of otherLinks) {
		const relation = link.label === 'arXiv' ? 'version of' : 'for';
		documentLines.push(
			`- [${pub.title} — ${link.label}](${link.href}): ${link.label} ${relation} the ${pub.venue} paper.`
		);
	}
}

if (hasSerPaper) {
	const ser = projectMap.get('ser');
	const serDesc = ser
		? cleanText(ser.summary) || cleanText(ser.description)
		: 'Speech emotion recognition paper.';
	documentLines.push(
		`- [Speech Emotion Recognition Paper (PDF)](${SITE}/docs/SER_Paper.pdf): ${serDesc}`
	);
}

if (hasResume) {
	documentLines.push(
		`- [Résumé (PDF)](${SITE}${RESUME_PATH}): Current résumé for ${profile.name}.`
	);
}

const socialLines = socials.map(s => {
	if (s.kind === 'email') {
		const loc = cleanText(profile.location);
		return `- [${s.name}](${s.href}): Direct contact${loc ? ` (${loc})` : ''}.`;
	}
	return `- [${s.name}](${s.href})`;
});

const content = `# ${profile.name}

> ${cleanText(profile.description)}

## Key Pages

- [Home](${SITE}): ${cleanText(profile.tagline)} ${cleanText(profile.subline)}
- [Projects](${SITE}/projects): Full index of recent AI/ML case studies and earlier software engineering projects.

## Background & Experience

${experience.map(formatExperienceLine).join('\n')}

## Recent Case Studies & AI/ML Projects

${recentProjects.map(formatProjectLine).join('\n')}

## Earlier Projects (2020–2021)

${earlierProjects.map(formatProjectLine).join('\n')}

## Publications & Documents

${documentLines.join('\n')}

## Profiles & Contact

${socialLines.join('\n')}
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), content);
