import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';
import { getAllProjectSlugs, getProjectData } from '@/lib/projects';
import { ProjectSlug, TRACK_LABELS } from '@/types/project';
import Technologies from '@/components/Projects/Technologies';
import MediaCarouselWrapper from '@/components/Projects/MediaCarouselWrapper';
import ProjectLinks from '@/components/ProjectLinks';
import Text from '@/components/utils/Placeholder';
import { visible } from '@/lib/placeholder';
import { SITE_URL } from '@/data/site';

export const getStaticPaths: GetStaticPaths = async () => ({
	paths: getAllProjectSlugs(),
	fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => ({
	props: { data: getProjectData(String(params?.slug)) },
});

const CASE_FIELDS: [keyof ProjectSlug, string][] = [
	['problem', 'Problem'],
	['approach', 'Approach'],
	['evaluation', 'How I evaluated it'],
	['result', 'Result'],
	['next', 'What I would do next'],
];

export default function Project({ data }: { data: ProjectSlug }) {
	const media = [...data.images, ...(data.docs || [])];
	const metaDesc = visible(data.summary) || data.description.slice(0, 160);
	const url = `${SITE_URL}/projects/${data.slug}`;
	const meta = [
		['Role', data.role],
		['Team', data.team],
		['When', data.year],
		['Context', data.context],
	].filter(([, v]) => visible(v as string));
	const caseFields = CASE_FIELDS.filter(([k]) => visible(data[k] as string));

	return (
		<>
			<Head>
				<title>{`${data.name} | Rohan Jain`}</title>
				<meta name="description" content={metaDesc} key="desc" />
				<meta
					property="og:title"
					content={`${data.name} | Rohan Jain`}
					key="ogtitle"
				/>
				<meta property="og:description" content={metaDesc} key="ogdesc" />
				<meta property="og:url" content={url} key="ogurl" />
				<link rel="canonical" href={url} key="canonical" />
			</Head>
			<main id="main-content" tabIndex={-1} className="scroll-mt-20">
				<article className="max-w-5xl mx-auto px-6 pt-32 pb-16">
					<header className="mb-10">
						{data.tracks && data.tracks.length > 0 && (
							<p className="text-sm font-medium text-accent mb-2">
								{data.tracks.map(t => TRACK_LABELS[t]).join(' · ')}
							</p>
						)}
						<h1 className="text-4xl sm:text-5xl font-semibold">{data.name}</h1>
						<Text
							as="p"
							value={data.summary}
							className="text-xl mt-4 text-muted block"
						/>
						{meta.length > 0 && (
							<dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
								{meta.map(([k, v]) => (
									<div key={k} className="flex gap-2">
										<dt className="font-semibold">{k}:</dt>
										<dd>
											<Text value={v as string} />
										</dd>
									</div>
								))}
							</dl>
						)}
					</header>
					<div
						className={`flex flex-col ${media.length ? 'md:flex-row' : ''} gap-10`}
					>
						{media.length > 0 && (
							<div className="md:w-1/2">
								<MediaCarouselWrapper
									media={media}
									slug={data.slug}
									projectName={data.name}
									mediaMeta={data.mediaMeta}
								/>
							</div>
						)}
						<div className={media.length ? 'md:w-1/2' : 'max-w-3xl'}>
							{caseFields.length > 0 ? (
								<div className="space-y-6">
									{caseFields.map(([k, label]) => (
										<section key={k}>
											<h2 className="text-lg font-semibold mb-1">{label}</h2>
											<Text
												as="p"
												value={data[k] as string}
												className="leading-relaxed block"
											/>
										</section>
									))}
								</div>
							) : (
								<p className="leading-relaxed">{data.description}</p>
							)}
							<div className="mt-8">
								<Technologies tech={data.technologies || []} inverted />
							</div>
							<div className="mt-6">
								<ProjectLinks
									link={data.link}
									website={data.website}
									github={visible(data.github)}
								/>
							</div>
						</div>
					</div>
				</article>
			</main>
		</>
	);
}
