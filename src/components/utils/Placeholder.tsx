import React from 'react';
import { isPlaceholder, visible } from '@/lib/placeholder';

/** Renders text, styling "TODO" placeholders so they stand out on previews. */
export default function Text({
	value,
	as: Tag = 'span',
	className = '',
}: {
	value?: string;
	as?: 'span' | 'p' | 'li' | 'div';
	className?: string;
}) {
	const shown = visible(value);
	if (!shown) return null;
	if (isPlaceholder(shown)) {
		return (
			<Tag
				className={`${className} border border-dashed border-accent text-accent px-1 rounded-sm`}
				data-placeholder
			>
				{shown}
			</Tag>
		);
	}
	return <Tag className={className}>{shown}</Tag>;
}
