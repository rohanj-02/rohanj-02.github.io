export type Track = 'ai-engineering' | 'nlp' | 'robotics';

export const TRACK_LABELS: Record<Track, string> = {
	'ai-engineering': 'AI engineering',
	nlp: 'NLP',
	robotics: 'Robotics and vision',
};

export type Project = {
	name: string;
	/** One-line summary shown on cards and used as the page's meta description. */
	summary?: string;
	description: string;
	images: string[];
	docs?: string[];
	link?: string;
	website?: string;
	github?: string;
	technologies?: string[];
	/** "recent" projects are case studies; "earlier" is 2020–21 work. */
	era?: 'recent' | 'earlier';
	year?: string;
	context?: string;
	role?: string;
	team?: string;
	tracks?: Track[];
	// Case-study fields. A value starting with "TODO" is a placeholder:
	// shown on previews, hidden on the production site.
	problem?: string;
	approach?: string;
	evaluation?: string;
	result?: string;
	next?: string;
};

export type ProjectSlug = Project & { slug: string };
