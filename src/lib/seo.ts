import { SITE_URL } from '@/data/site';

/** Builds a normalized absolute URL on the canonical site origin. */
export function absoluteUrl(path = ''): string {
	const base = SITE_URL.replace(/\/+$/, '');
	if (!path || path === '/') return base;
	if (/^https?:\/\//i.test(path)) return path;
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Trims a meta description cleanly to <= maxLength characters without cutting
 * mid-word. Prefers a complete sentence boundary when one preserves enough
 * context, otherwise trims at the last word boundary and appends an ellipsis.
 */
export function truncateMetaDescription(text: string, maxLength = 160): string {
	const normalized = text.replace(/\s+/g, ' ').trim();
	if (normalized.length <= maxLength) return normalized;

	const slice = normalized.slice(0, maxLength);

	// Prefer a complete sentence boundary if it keeps at least ~55% of the budget.
	const sentenceMatches = [...slice.matchAll(/[.!?](?=\s|$)/g)];
	if (sentenceMatches.length > 0) {
		const lastMatch = sentenceMatches[sentenceMatches.length - 1];
		const endIndex = (lastMatch.index ?? 0) + 1;
		if (endIndex >= Math.floor(maxLength * 0.55)) {
			return slice.slice(0, endIndex).trim();
		}
	}

	// Fall back to the last word boundary leaving room for the ellipsis.
	const budget = normalized.slice(0, maxLength - 1);
	const lastSpace = budget.lastIndexOf(' ');
	const trimmed = (lastSpace > 0 ? budget.slice(0, lastSpace) : budget)
		.replace(/[\s,;:–—-]+$/, '')
		.trim();

	return `${trimmed}…`;
}
