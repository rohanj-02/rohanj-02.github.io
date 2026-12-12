import Head from 'next/head';
import { getEarlierProjects, getRecentProjects } from '@/lib/projects';
import { ProjectSlug } from '@/types/project';
import ProjectSection from '@/components/Projects/ProjectSection';
import { SITE_URL } from '@/data/site';

export async function getStaticProps() {
	return {
		props: { recent: getRecentProjects(), earlier: getEarlierProjects() },
	};
}

export default function ProjectHomePage({
	recent,
	earlier,
}: {
	recent: ProjectSlug[];
	earlier: ProjectSlug[];
}) {
	return (
		<>
			<Head>
				<title>Projects | Rohan Jain</title>
				<meta
					name="description"
					content="Projects by Rohan Jain: LLM evaluation, segmentation, document extraction and earlier full-stack work."
					key="desc"
				/>
				<link rel="canonical" href={`${SITE_URL}/projects`} key="canonical" />
				<meta
					property="og:title"
					content="Projects | Rohan Jain"
					key="ogtitle"
				/>
				<meta property="og:url" content={`${SITE_URL}/projects`} key="ogurl" />
			</Head>
			<main id="main-content" tabIndex={-1} className="pt-20 scroll-mt-20">
				<header className="max-w-4xl mx-auto px-5 pt-10">
					<h1 className="font-serif font-normal text-4xl sm:text-5xl text-accent text-center">
						Projects
					</h1>
				</header>
				<ProjectSection projects={recent} title="Recent Work" />
				<ProjectSection
					projects={earlier}
					title="Earlier Work (2020–2021)"
					inverted
					compact
				/>
			</main>
		</>
	);
}
