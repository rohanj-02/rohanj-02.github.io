import React from 'react';
import Section from '../Layout/Section';
import Text from '../utils/Placeholder';
import { publications, research } from '@/data/site';

export default function Research() {
	return (
		<Section
			id="research"
			title="Research"
			inverted
			className="max-w-3xl flex flex-col gap-8"
		>
			{publications.map(pub => (
				<article key={pub.title}>
					<p className="text-sm font-medium text-accent">{pub.venue}</p>
					<h3 className="text-xl font-semibold mt-1">{pub.title}</h3>
					<p className="text-sm mt-1 opacity-80">{pub.authors}</p>
					<p className="mt-3 leading-relaxed">{pub.summary}</p>
					<div className="flex gap-4 mt-3">
						{pub.links.map(l => (
							<a
								key={l.href}
								href={l.href}
								target="_blank"
								rel="noreferrer"
								className="font-medium underline underline-offset-4 hover:text-accent"
							>
								{l.label}
							</a>
						))}
					</div>
				</article>
			))}
			<article>
				<div className="flex flex-wrap items-baseline justify-between gap-x-4">
					<h3 className="text-lg font-semibold">
						<a
							href={research.labUrl}
							target="_blank"
							rel="noreferrer"
							className="hover:text-accent"
						>
							{research.lab}
						</a>
					</h3>
					<Text value={research.dates} className="text-sm opacity-80" />
				</div>
				<p className="mt-2">{research.summary}</p>
			</article>
		</Section>
	);
}
