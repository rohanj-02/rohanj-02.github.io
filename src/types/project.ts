export type Track = 'ai-engineering' | 'nlp' | 'robotics';

export const TRACK_LABELS: Record<Track, string> = {
	'ai-engineering': 'AI engineering',
	nlp: 'NLP',
	robotics: 'Robotics and vision',
};

export type VideoTrackMeta = {
	kind: 'descriptions' | 'captions' | 'subtitles';
	src: string;
	srcLang: string;
	label: string;
	default?: boolean;
};

export type MediaMeta = {
	/** Descriptive alt text for images, or fallback label for videos. */
	alt?: string;
	/** Accessible aria-label for video elements. */
	label?: string;
	/** Collapsible text transcript or visual description for video slides. */
	transcript?: string;
	/** WebVTT tracks for video slides. */
	tracks?: VideoTrackMeta[];
};

export type Project = {
	name: string;
	/** One-line summary shown on cards and used as the page's meta description. */
	summary?: string;
	description: string;
	images: string[];
	mediaMeta?: Record<string, MediaMeta>;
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
