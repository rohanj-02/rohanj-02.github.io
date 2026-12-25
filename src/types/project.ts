export type Track = 'ai-engineering' | 'nlp' | 'robotics';

export const TRACK_LABELS: Record<Track, string> = {
	'ai-engineering': 'AI engineering',
	nlp: 'NLP',
	robotics: 'Robotics and vision',
};

export type MediaMeta = {
	/** Descriptive alt text for images, or fallback label for videos. */
	alt?: string;
	/** Static first-frame poster image path for animated GIFs when paused. */
	poster?: string;
	/** Intrinsic image width in pixels. */
	width?: number;
	/** Intrinsic image height in pixels. */
	height?: number;
	/** Accessible aria-label for video elements. */
	label?: string;
	/** Collapsible visual description for video slides. */
	description?: string;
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
	/** The company or product's LinkedIn page. */
	linkedin?: string;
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
	// shown on previews, hidden on the production site. A list shows as bullet points.
	problem?: string | string[];
	approach?: string | string[];
	evaluation?: string | string[];
	result?: string | string[];
	next?: string | string[];
};

export type ProjectSlug = Project & { slug: string };
