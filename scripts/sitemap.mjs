// Writes public/sitemap.xml from the project files before each build.
import fs from 'node:fs';
import path from 'node:path';
import { cleanText, loadSiteData } from './site-data.mjs';

const { SITE_URL, profile, PROJECTS_DESCRIPTION } = loadSiteData();
const PROJECTS_DIR = path.join(process.cwd(), 'src/projects');

const escapeXml = text =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const pages = [
	['', profile.description],
	['/projects', PROJECTS_DESCRIPTION],
	...fs
		.readdirSync(PROJECTS_DIR)
		.filter(f => f.endsWith('.json'))
		.map(f => {
			const project = JSON.parse(
				fs.readFileSync(path.join(PROJECTS_DIR, f), 'utf8')
			);
			return [
				`/projects/${f.replace(/\.json$/, '')}`,
				cleanText(project.summary) || project.description,
			];
		}),
];

// Sitemaps have no description field of their own, so this uses Dublin Core's.
const entries = pages.map(([route, text]) => {
	const description = escapeXml(cleanText(text));
	return [
		'  <url>',
		`    <loc>${SITE_URL}${route}</loc>`,
		...(description
			? [`    <dc:description>${description}</dc:description>`]
			: []),
		'  </url>',
	].join('\n');
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:dc="http://purl.org/dc/elements/1.1/">
${entries.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(process.cwd(), 'public/sitemap.xml'), xml);
