import React from 'react';
import Link from 'next/link';
import ProjectCard from './ProjectCard';
import Section from '../Layout/Section';
import { ProjectSlug } from '@/types/project';

export default function ProjectSection({
	projects,
	seeAll = false,
	title = 'Projects',
	inverted = false,
	compact = false,
}: {
	projects: ProjectSlug[];
	seeAll?: boolean;
	title?: string;
	inverted?: boolean;
	compact?: boolean;
}) {
	return (
		<Section
			id={seeAll ? 'projects' : title.toLowerCase().split(' ')[0]}
			title={title}
			inverted={inverted}
			className="max-w-4xl flex flex-col"
		>
			<div
				className={
					compact ? 'grid sm:grid-cols-2 gap-4' : 'flex flex-col gap-6'
				}
			>
				{projects.map(proj => (
					<ProjectCard
						key={proj.slug}
						project={proj}
						compact={compact}
						inverted={inverted}
					/>
				))}
			</div>
			{seeAll && (
				<Link
					href="/projects"
					className="self-end mt-6 font-medium hover:text-accent underline-offset-4 hover:underline"
				>
					See all projects →
				</Link>
			)}
		</Section>
	);
}
