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

export const matches = (t: TrackFilter, tracks: Track[]) =>
	t === 'all' || tracks.includes(t);

export const TOTAL = ledger.length;
export const countFor = (t: TrackFilter) =>
	ledger.filter(e => matches(t, e.tracks)).length;
