import { Track, TRACK_LABELS } from '@/types/project';
import { ledger } from '@/data/home';

export type TrackFilter = Track | 'all';

export const FILTERS: TrackFilter[] = [
	'all',
	'ai-engineering',
	'nlp',
	'robotics',
];

export const filterLabel = (t: TrackFilter) =>
	t === 'all' ? 'All work' : TRACK_LABELS[t];

// Short names used in #track= links, plus aliases people might type or share.
const HASH: Record<Track, string> = {
	'ai-engineering': 'ai',
	nlp: 'nlp',
	robotics: 'robotics',
};
const ALIAS: Record<string, TrackFilter> = {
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

export const trackFromHash = (hash: string): TrackFilter | null => {
	const m = hash.match(/track=([\w-]+)/);
	if (!m) return null;
	return ALIAS[m[1].toLowerCase()] ?? 'all';
};

export const hashFor = (t: TrackFilter) =>
	t === 'all' ? '' : `#track=${HASH[t]}`;

export const matches = (t: TrackFilter, tracks: Track[]) =>
	t === 'all' || tracks.includes(t);

export const TOTAL = ledger.length;
export const countFor = (t: TrackFilter) =>
	ledger.filter(e => matches(t, e.tracks)).length;
