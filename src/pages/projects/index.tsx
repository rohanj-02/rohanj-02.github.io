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
			<div className="pt-20">
				<ProjectSection projects={recent} title="Recent Work" />
				<ProjectSection
					projects={earlier}
					title="Earlier Work (2020–2021)"
					inverted
					compact
				/>
			</div>
		</>
	);
}
