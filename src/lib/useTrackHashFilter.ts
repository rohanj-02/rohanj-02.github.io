import { useCallback, useEffect, useState } from 'react';
import {
	BaseTrackFilter,
	TrackHashExtensions,
	formatTrackHash,
	parseTrackHash,
} from '@/lib/trackHash';

export function useTrackHashFilter<TExtra extends string = never>(
	extensions?: TrackHashExtensions<TExtra>
): [
	BaseTrackFilter | TExtra,
	(next: BaseTrackFilter | TExtra, focusAll?: boolean) => void,
] {
	type Filter = BaseTrackFilter | TExtra;
	const [filter, setFilterState] = useState<Filter>('all');

	const setFilter = useCallback(
		(next: Filter, focusAll = false) => {
			setFilterState(next);
			const { pathname, search } = window.location;
			history.replaceState(
				null,
				'',
				`${pathname}${search}${formatTrackHash(next, extensions)}`
			);
			if (focusAll) {
				document
					.querySelector<HTMLButtonElement>('.tabs button[data-track="all"]')
					?.focus();
			}
		},
		[extensions]
	);

	// Keep filter state synchronized with #track= URL hashes and browser history.
	useEffect(() => {
		const syncFromHash = () => {
			const hash = window.location.hash;
			if (!hash) {
				setFilterState('all');
				return;
			}
			const parsed = parseTrackHash(hash, extensions);
			if (parsed) setFilterState(parsed);
		};
		syncFromHash();
		window.addEventListener('hashchange', syncFromHash);
		return () => window.removeEventListener('hashchange', syncFromHash);
	}, [extensions]);

	return [filter, setFilter];
}
