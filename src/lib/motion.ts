// Shared motion helpers. Every effect checks these before it starts, so reduced motion and
// touch-only devices get the plain page.

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export const prefersReducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches;

/** Calls `fn` whenever one of the media queries flips; returns the cleanup. */
export function watchMedia(queries: string[], fn: () => void) {
	const lists = queries.map(q => window.matchMedia(q));
	lists.forEach(l => l.addEventListener('change', fn));
	return () => lists.forEach(l => l.removeEventListener('change', fn));
}

/** The site's arrival curve (expo out), for WAAPI calls; CSS uses --ease-out. */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_IN = 'cubic-bezier(0.7, 0, 0.84, 0)';
