import React from 'react';
import Section from '../Layout/Section';

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
	<a
		href={href}
		target="_blank"
		rel="noreferrer"
		className="text-accent underline-offset-4 hover:underline"
	>
		{children}
	</a>
);

export default function AboutMe() {
	return (
		<Section
			id="about-me"
			title="About Me"
			inverted
			className="max-w-4xl flex flex-col sm:flex-row items-center"
		>
			<div className="flex justify-center sm:mr-8 mb-6 sm:mb-0 shrink-0">
				<img
					src="/images/profile_image.webp"
					className="max-h-72 w-auto"
					alt="Rohan Jain"
					width={288}
					height={288}
				/>
			</div>
			<div className="space-y-4 leading-relaxed">
				<p>
					I&apos;m a software engineer moving into AI systems. I&apos;m doing my
					Master of Computer Science at <A href="https://illinois.edu/">UIUC</A>
					, focused on AI systems, after three years at{' '}
					<A href="https://www.goldmansachs.com/">Goldman Sachs</A>, where I
					worked as a Software Engineer II on a high-throughput platform built
					with Spring Boot on AWS and prototyped a RAG system over internal
					policies.
				</p>
				<p>
					Most of what I build has the same move in it: build the measuring
					stick before trusting the result. That runs from my{' '}
					<A href="https://aclanthology.org/2024.lrec-main.551">
						LREC-COLING 2024 paper
					</A>{' '}
					on privacy policy summarization, to a study of bias in LLM judges, to
					a segmentation model whose evaluator had to reproduce published scores
					before we compared anything.
				</p>
				<p>
					This year I&apos;m working on LLM evaluation and NLP, and moving
					toward robot learning, where I care most about making models work
					reliably in real-world conditions. I also work with real railway
					inspection data at RailTEC.
				</p>
				<p className="font-medium">
					Looking for Summer 2027 internships in AI engineering, ML and software
					engineering.
				</p>
			</div>
		</Section>
	);
}
