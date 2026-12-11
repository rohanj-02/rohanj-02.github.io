import React from 'react';
import Section from '../Layout/Section';
import Text from '../utils/Placeholder';
import { experience } from '@/data/site';

export default function Experience() {
	return (
		<Section
			id="experience"
			title="Experience and Education"
			className="max-w-3xl flex flex-col"
		>
			<ol className="relative border-l border-muted/40">
				{experience.map((role, i) => (
					<li key={i} className="ml-6 pb-10 last:pb-0">
						<span
							className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-accent"
							aria-hidden="true"
						/>
						<div className="flex flex-wrap items-baseline justify-between gap-x-4">
							<h3 className="text-xl font-semibold">
								{role.orgUrl ? (
									<a
										href={role.orgUrl}
										target="_blank"
										rel="noreferrer"
										className="hover:text-accent"
									>
										{role.org}
									</a>
								) : (
									role.org
								)}
							</h3>
							<Text value={role.dates} className="text-sm text-muted" />
						</div>
						<p className="font-medium">{role.title}</p>
						<p className="text-sm text-muted">{role.place}</p>
						{role.points.length > 0 && (
							<ul className="mt-2 list-disc pl-5 space-y-1">
								{role.points.map((pt, j) => (
									<Text key={j} as="li" value={pt} />
								))}
							</ul>
						)}
					</li>
				))}
			</ol>
		</Section>
	);
}
