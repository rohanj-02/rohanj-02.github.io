import { Track } from '@/types/project';

export type BaseTrackFilter = 'all' | Track;

export type TrackHashExtensions<TExtra extends string = never> = {
	aliases?: Record<string, BaseTrackFilter | TExtra>;
	hashes?: Partial<Record<TExtra, string>>;
};

// Short names used in #track= links, plus aliases people might type or share.
const BASE_HASH: Record<Track, string> = {
	'ai-engineering': 'ai',
	nlp: 'nlp',
	robotics: 'robotics',
};

const BASE_ALIAS: Record<string, BaseTrackFilter> = {
	all: 'all',
	ai: 'ai-engineering',
	'ai-engineering': 'ai-engineering',
	ml: 'ai-engineering',
	engineering: 'ai-engineering',
	nlp: 'nlp',
	language: 'nlp',
	robotics: 'robotics',
	robot: 'robotics',
	vision: 'robotics',
	cv: 'robotics',
};

export function parseTrackHash<TExtra extends string = never>(
	hash: string,
	extensions?: TrackHashExtensions<TExtra>
): BaseTrackFilter | TExtra | null {
	const match = hash.match(/track=([\w-]+)/i);
	if (!match) return null;
	const key = match[1].toLowerCase();
	if (
		extensions?.aliases &&
		Object.prototype.hasOwnProperty.call(extensions.aliases, key)
	) {
		return extensions.aliases[key];
	}
	if (Object.prototype.hasOwnProperty.call(BASE_ALIAS, key)) {
		return BASE_ALIAS[key];
	}
	return 'all';
}

export function formatTrackHash<TExtra extends string = never>(
	filter: BaseTrackFilter | TExtra,
	extensions?: TrackHashExtensions<TExtra>
): string {
	if (filter === 'all') return '';
	if (Object.prototype.hasOwnProperty.call(BASE_HASH, filter)) {
		return `#track=${BASE_HASH[filter as Track]}`;
	}
	const extraHash = extensions?.hashes?.[filter as TExtra];
	return extraHash ? `#track=${extraHash}` : '';
}
