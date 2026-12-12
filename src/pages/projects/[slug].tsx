import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import {
	getAllProjectSlugs,
	getProjectData,
	getRelatedProjects,
} from '@/lib/projects';
import { ProjectSlug, TRACK_LABELS } from '@/types/project';
import Technologies from '@/components/Projects/Technologies';
import MediaCarouselWrapper from '@/components/Projects/MediaCarouselWrapper';
import ProjectLinks from '@/components/ProjectLinks';
import Text from '@/components/utils/Placeholder';
import SeoHead from '@/components/SEO/SeoHead';
import JsonLd from '@/components/SEO/JsonLd';
import { visible } from '@/lib/placeholder';
import { truncateMetaDescription } from '@/lib/seo';
import { buildProjectDetailJsonLd } from '@/lib/schema';
import { hasResume, profile, RESUME_PATH } from '@/data/site';

export const getStaticPaths: GetStaticPaths = async () => ({
	paths: getAllProjectSlugs(),
	fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
	const slug = String(params?.slug);
	return {
		props: {
			data: getProjectData(slug),
			related: getRelatedProjects(slug, 3),
		},
	};
};

const CASE_FIELDS: [keyof ProjectSlug, string][] = [
	['problem', 'Problem'],
	['approach', 'Approach'],
	['evaluation', 'How I evaluated it'],
	['result', 'Result'],
	['next', 'What I would do next'],
];

export default function Project({
	data,
	related,
}: {
	data: ProjectSlug;
	related: ProjectSlug[];
}) {
	const media = [...data.images, ...(data.docs || [])];
	const title = `${data.name} | Rohan Jain`;
	const metaDesc = truncateMetaDescription(
		visible(data.summary) || data.description
	);
	const jsonLd = buildProjectDetailJsonLd(data);
	const meta = [
		['Role', data.role],
		['Team', data.team],
		['When', data.year],
		['Context', data.context],
	].filter(([, v]) => visible(v as string));
	const caseFields = CASE_FIELDS.filter(([k]) => visible(data[k] as string));

	return (
		<>
			<SeoHead
				title={title}
				description={metaDesc}
				path={`/projects/${data.slug}`}
			/>
			<JsonLd data={jsonLd} />
			<article className="max-w-5xl mx-auto px-6 pt-28 pb-16">
				<nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
					<ol className="flex flex-wrap items-center gap-2">
						<li>
							<Link href="/" className="hover:text-accent hover:underline">
								Home
							</Link>
						</li>
						<li aria-hidden="true">/</li>
						<li>
							<Link
								href="/projects"
								className="hover:text-accent hover:underline"
							>
								Projects
							</Link>
						</li>
						<li aria-hidden="true">/</li>
						<li aria-current="page" className="text-secondary font-medium">
							{data.name}
						</li>
					</ol>
				</nav>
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
							<MediaCarouselWrapper media={media} slug={data.slug} />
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

				{related.length > 0 && (
					<section
						aria-labelledby="related-projects-heading"
						className="mt-16 pt-10 border-t border-current/15"
					>
						<div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
							<h2
								id="related-projects-heading"
								className="text-xl font-semibold text-secondary"
							>
								More projects
							</h2>
							<Link
								href="/projects"
								className="text-sm font-medium text-accent hover:underline"
							>
								View all projects &rarr;
							</Link>
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
							{related.map(item => (
								<Link
									key={item.slug}
									href={`/projects/${item.slug}`}
									className="block rounded-lg border border-current/20 p-4 hover:border-accent transition"
								>
									<h3 className="font-semibold text-base text-secondary">
										{item.name}
									</h3>
									<p className="text-sm mt-1 text-muted line-clamp-2">
										{visible(item.summary) || item.description}
									</p>
								</Link>
							))}
						</div>
					</section>
				)}

				<aside
					aria-labelledby="project-cta-heading"
					className="mt-12 rounded-lg border border-current/15 bg-hoverCol p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
				>
					<div>
						<h2
							id="project-cta-heading"
							className="text-lg font-semibold text-secondary"
						>
							Interested in working together?
						</h2>
						<p className="text-sm text-muted mt-1">{profile.seeking}</p>
					</div>
					<div className="flex flex-wrap items-center gap-3 shrink-0 text-sm font-medium">
						<Link
							href="/#contact"
							className="inline-flex items-center rounded-md bg-accent-fill px-4 py-2 text-primary hover:opacity-90 transition"
						>
							Get in touch
						</Link>
						<a
							href={`mailto:${profile.email}`}
							className="text-accent hover:underline px-2 py-1"
						>
							Email me
						</a>
						{hasResume && (
							<a
								href={RESUME_PATH}
								className="text-accent hover:underline px-2 py-1"
							>
								Résumé (PDF)
							</a>
						)}
					</div>
				</aside>
			</article>
		</>
	);
}
