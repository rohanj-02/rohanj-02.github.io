// Placeholders are strings that start with "TODO". They are shown on local and
// preview builds so they are easy to spot, and hidden on the production site.
export const isPlaceholder = (value?: string): boolean =>
	!!value && value.trim().startsWith('TODO');

export const showPlaceholders =
	process.env.NEXT_PUBLIC_VERCEL_ENV !== 'production';

/** Returns the value if it should be rendered, otherwise undefined. */
export const visible = (value?: string): string | undefined => {
	if (!value) return undefined;
	if (isPlaceholder(value) && !showPlaceholders) return undefined;
	return value;
};
