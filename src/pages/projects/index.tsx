import { getEarlierProjects, getRecentProjects } from '@/lib/projects';
import { ProjectSlug } from '@/types/project';
import ProjectSection from '@/components/Projects/ProjectSection';
import SeoHead from '@/components/SEO/SeoHead';
import JsonLd from '@/components/SEO/JsonLd';
import { buildProjectsJsonLd } from '@/lib/schema';

const TITLE = 'Projects | Rohan Jain';
const DESCRIPTION =
	'Projects by Rohan Jain: LLM evaluation, segmentation, document extraction and earlier full-stack work.';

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
	const jsonLd = buildProjectsJsonLd(
		[...recent, ...earlier],
		TITLE,
		DESCRIPTION
	);

	return (
		<>
			<SeoHead title={TITLE} description={DESCRIPTION} path="/projects" />
			<JsonLd data={jsonLd} />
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
