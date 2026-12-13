import { Track } from '@/types/project';

const base = {
	'aria-hidden': true,
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.8,
} as const;

export function ArrowIcon() {
	return (
		<svg
			{...base}
			className="i-arrow"
			width="16"
			height="16"
			viewBox="0 0 16 16"
		>
			<path d="M3 8h10M9 4l4 4-4 4" />
		</svg>
	);
}

export function ExternalIcon() {
	return (
		<svg {...base} className="i-ext" width="14" height="14" viewBox="0 0 16 16">
			<path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7 9" />
		</svg>
	);
}

/** Track glyphs: square = AI engineering, circle = NLP, triangle = robotics and vision. */
export function TrackIcon({ track }: { track: Track | 'all' }) {
	return (
		<svg {...base} width="18" height="18" viewBox="0 0 18 18">
			{track === 'all' && <path d="M2 9h14M9 2v14" />}
			{track === 'ai-engineering' && (
				<rect x="3" y="3" width="12" height="12" />
			)}
			{track === 'nlp' && <circle cx="9" cy="9" r="6.5" />}
			{track === 'robotics' && <path d="M9 2.5 16 15H2z" />}
		</svg>
	);
}

/** The tick on the copy button; drawn in by CSS when the address is copied. */
export function TickIcon() {
	return (
		<svg {...base} className="tick" width="16" height="16" viewBox="0 0 16 16">
			<path d="M3 8.5 6.5 12 13 4.5" pathLength={1} />
		</svg>
	);
}
