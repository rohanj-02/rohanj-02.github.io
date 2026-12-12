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

const normalizeTag = (tag: string) =>
	tag.toLowerCase().replace(/[^a-z0-9]/g, '');

export function getRelatedProjects(slug: string, limit = 3): ProjectSlug[] {
	const current = getProjectData(slug);
	const currentTech = new Set((current.technologies || []).map(normalizeTag));
	const currentTracks = new Set(current.tracks || []);
	const orderedSlugs = [...RECENT, ...EARLIER];

	return orderedSlugs
		.filter(candidateSlug => candidateSlug !== slug)
		.map((candidateSlug, index) => {
			const candidate = getProjectData(candidateSlug);
			const sharedTech = (candidate.technologies || []).filter(t =>
				currentTech.has(normalizeTag(t))
			).length;
			const sharedTracks = (candidate.tracks || []).filter(t =>
				currentTracks.has(t)
			).length;
			const sameEra = candidate.era && candidate.era === current.era ? 1 : 0;
			const score = sharedTech * 3 + sharedTracks * 2 + sameEra;
			return { candidate, score, index };
		})
		.sort((a, b) => b.score - a.score || a.index - b.index)
		.slice(0, limit)
		.map(entry => entry.candidate);
}
