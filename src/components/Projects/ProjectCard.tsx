import React from 'react';
import Link from 'next/link';
import Technologies from './Technologies';
import { ProjectSlug, TRACK_LABELS } from '@/types/project';
import { visible } from '@/lib/placeholder';

export default function ProjectCard({
	project,
	compact = false,
	inverted = false,
}: {
	project: ProjectSlug;
	compact?: boolean;
	inverted?: boolean;
}) {
	const {
		name,
		description,
		summary,
		images,
		slug,
		technologies,
		tracks,
		year,
		context,
	} = project;
	const blurb = visible(summary) || description;
	const image = images[0];
	const meta = [visible(year), visible(context)].filter(Boolean).join(' · ');

	if (compact) {
		return (
			<Link
				href={`/projects/${slug}`}
				className={`block rounded-lg border border-current/20 p-4 transition ${
					inverted ? 'hover:border-[var(--metal)]' : 'hover:border-accent'
				}`}
			>
				<h3 className="font-semibold text-lg">{name}</h3>
				<p
					className={`text-sm mt-1 line-clamp-2 ${
						inverted ? 'text-[var(--on2)]' : 'text-muted'
					}`}
				>
					{blurb}
				</p>
			</Link>
		);
	}

	return (
		<Link
			href={`/projects/${slug}`}
			className="group flex flex-col-reverse sm:flex-row rounded-lg shadow-xl overflow-hidden bg-secondary text-primary transition-transform duration-200 hover:-translate-y-1"
		>
			<div
				className={`flex flex-col justify-center p-6 ${image ? 'sm:w-3/5' : 'w-full'}`}
			>
				{tracks && tracks.length > 0 && (
					<p className="text-xs font-semibold uppercase tracking-wide text-[var(--metal)]">
						{tracks.map(t => TRACK_LABELS[t]).join(' · ')}
					</p>
				)}
				<h3 className="text-2xl font-semibold mt-1 group-hover:text-[var(--metal)]">
					{name}
				</h3>
				{meta && <p className="text-sm text-[var(--on2)] mt-1">{meta}</p>}
				<p className="mt-3 leading-relaxed">{blurb}</p>
				<div className="mt-4">
					<Technologies tech={(technologies || []).slice(0, 6)} />
				</div>
			</div>
			{image && (
				<div className="sm:w-2/5 max-h-64 sm:max-h-none overflow-hidden">
					<img
						src={image}
						alt=""
						className="h-full w-full object-cover"
						loading="lazy"
					/>
				</div>
			)}
		</Link>
	);
}
