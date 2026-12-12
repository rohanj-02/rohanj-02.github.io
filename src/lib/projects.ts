import fs from 'fs';
import path from 'path';
import { ProjectSlug } from '@/types/project';

const projectsDirectory = path.join(process.cwd(), 'src/projects');

// Order matters: this is the order projects appear on the site.
const RECENT = [
	'binocular',
	'word-before-the-verdict',
	'expense-extractor',
	'railtec',
	'ifind',
];
const FEATURED = [
	'binocular',
	'word-before-the-verdict',
	'expense-extractor',
	'ifind',
];
const EARLIER = [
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

export function getAllProjectSlugs(): { params: { slug: string } }[] {
	return fs
		.readdirSync(projectsDirectory)
		.filter(f => f.endsWith('.json'))
		.map(fileName => ({ params: { slug: fileName.replace(/\.json$/, '') } }));
}

export function getProjectData(slug: string): ProjectSlug {
	const fullPath = path.join(projectsDirectory, `${slug}.json`);
	const fileContents = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
	return { docs: [], images: [], slug, ...fileContents };
}

const load = (slugs: string[]) => slugs.map(getProjectData);

export function getFeaturedProjects(): ProjectSlug[] {
	return load(FEATURED);
}

export function getRecentProjects(): ProjectSlug[] {
	return load(RECENT);
}

export function getEarlierProjects(): ProjectSlug[] {
	return load(EARLIER);
}

export type AdjacentProject = {
	slug: string;
	name: string;
};

export function getAdjacentProjects(slug: string): {
	prev: AdjacentProject | null;
	next: AdjacentProject | null;
} {
	const ordered = [...RECENT, ...EARLIER];
	const idx = ordered.indexOf(slug);
	if (idx === -1) return { prev: null, next: null };

	const toRef = (s: string): AdjacentProject => {
		const data = getProjectData(s);
		return { slug: data.slug, name: data.name };
	};

	return {
		prev: idx > 0 ? toRef(ordered[idx - 1]) : null,
		next: idx < ordered.length - 1 ? toRef(ordered[idx + 1]) : null,
	};
}
