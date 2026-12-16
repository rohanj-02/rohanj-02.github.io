// Shared motion helpers. Every effect checks these before it starts, so reduced motion and
// touch-only devices get the plain page.

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';
export const MOTION_STORAGE_KEY = 'site-motion-preference';

export type MotionOverride = 'paused' | 'running';

export const prefersReducedMotion = () =>
	typeof window !== 'undefined' &&
	typeof window.matchMedia === 'function' &&
	window.matchMedia(REDUCED_MOTION).matches;

export function readMotionOverride(): MotionOverride | null {
	if (typeof window === 'undefined') return null;
	try {
		const value = window.localStorage.getItem(MOTION_STORAGE_KEY);
		if (value === 'paused' || value === 'running') return value;
	} catch {
		// Restricted browsing modes may block storage access.
	}
	return null;
}

export function writeMotionOverride(value: MotionOverride): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(MOTION_STORAGE_KEY, value);
	} catch {
		// Restricted browsing modes may block storage access.
	}
}

/** Calls `fn` whenever one of the media queries flips; returns the cleanup. */
export function watchMedia(queries: string[], fn: () => void) {
	if (
		typeof window === 'undefined' ||
		typeof window.matchMedia !== 'function'
	) {
		return () => {};
	}
	const lists = queries.map(q => window.matchMedia(q));
	lists.forEach(l => {
		if (typeof l.addEventListener === 'function') {
			l.addEventListener('change', fn);
		} else if (typeof l.addListener === 'function') {
			l.addListener(fn);
		}
	});
	return () =>
		lists.forEach(l => {
			if (typeof l.removeEventListener === 'function') {
				l.removeEventListener('change', fn);
			} else if (typeof l.removeListener === 'function') {
				l.removeListener(fn);
			}
		});
}

/** The site's arrival curve (expo out), for WAAPI calls; CSS uses --ease-out. */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_IN = 'cubic-bezier(0.7, 0, 0.84, 0)';
