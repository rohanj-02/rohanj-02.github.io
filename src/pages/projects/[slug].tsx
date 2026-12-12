import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import {
	AdjacentProject,
	getAdjacentProjects,
	getAllProjectSlugs,
	getProjectData,
} from '@/lib/projects';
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

export const getStaticProps: GetStaticProps = async ({ params }) => {
	const slug = String(params?.slug);
	const { prev, next } = getAdjacentProjects(slug);
	return {
		props: { data: getProjectData(slug), prev, next },
	};
};

const CASE_FIELDS: [keyof ProjectSlug, string][] = [
	['problem', 'Problem'],
	['approach', 'Approach'],
	['evaluation', 'How I evaluated it'],
	['result', 'Result'],
	['next', 'What I would do next'],
];

type SectionNavItem = {
	id: string;
	label: string;
};

export default function Project({
	data,
	prev,
	next,
}: {
	data: ProjectSlug;
	prev: AdjacentProject | null;
	next: AdjacentProject | null;
}) {
	const media = [...data.images, ...(data.docs || [])];
	const metaDesc = visible(data.summary) || data.description.slice(0, 160);
	const url = `${SITE_URL}/projects/${data.slug}`;
	const meta = [
		['Role', data.role],
		['Team', data.team],
		['When', data.year],
		['Context', data.context],
	].filter(([, v]) => visible(v as string));
	const caseFields = useMemo(
		() => CASE_FIELDS.filter(([k]) => visible(data[k] as string)),
		[data]
	);
	const hasTech = Boolean(data.technologies && data.technologies.length > 0);
	const hasLinks = Boolean(data.link || data.website || visible(data.github));
	const hasMedia = media.length > 0;

	const sections = useMemo<SectionNavItem[]>(() => {
		const items: SectionNavItem[] = [];
		if (hasMedia) items.push({ id: 'media', label: 'Media' });
		if (caseFields.length > 0) {
			caseFields.forEach(([k, label]) =>
				items.push({ id: `case-${String(k)}`, label })
			);
		} else {
			items.push({ id: 'overview', label: 'Overview' });
		}
		if (hasTech) items.push({ id: 'technologies', label: 'Technologies' });
		if (hasLinks) items.push({ id: 'links', label: 'Links' });
		return items;
	}, [caseFields, hasMedia, hasTech, hasLinks]);

	const spiedIds = useMemo(() => {
		const mainIds = sections.filter(s => s.id !== 'media').map(s => s.id);
		return mainIds.length > 0 ? mainIds : sections.map(s => s.id);
	}, [sections]);
	const spiedKey = spiedIds.join(',');
	const defaultActiveId = spiedIds[0] ?? sections[0]?.id ?? '';

	const [activeState, setActiveState] = useState<{ slug: string; id: string }>(
		() => ({ slug: data.slug, id: defaultActiveId })
	);

	const activeSection =
		activeState.slug === data.slug &&
		sections.some(s => s.id === activeState.id)
			? activeState.id
			: defaultActiveId;

	useEffect(() => {
		if (!('IntersectionObserver' in window) || !spiedKey) return;
		const ids = spiedKey.split(',');
		const lastId = ids[ids.length - 1];
		const updateActive = (id: string) => {
			setActiveState(prev =>
				prev.id === id && prev.slug === data.slug
					? prev
					: { slug: data.slug, id }
			);
		};
		const isNearBottom = () =>
			window.scrollY > 0 &&
			window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 48;

		const io = new IntersectionObserver(
			entries => {
				if (isNearBottom() && lastId) {
					updateActive(lastId);
					return;
				}
				const topVisible = entries
					.filter(entry => entry.isIntersecting)
					.sort(
						(a, b) => a.boundingClientRect.top - b.boundingClientRect.top
					)[0];
				if (topVisible) {
					updateActive(topVisible.target.id);
				}
			},
			{ rootMargin: '-25% 0px -60% 0px' }
		);
		ids.forEach(id => {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		});

		const onScroll = () => {
			if (isNearBottom() && lastId) {
				updateActive(lastId);
			}
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			io.disconnect();
			window.removeEventListener('scroll', onScroll);
		};
	}, [data.slug, spiedKey]);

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
			<div className="fl">
				<main className="paper">
					<article className="page case-page">
						<nav className="case-crumb" aria-label="Breadcrumb">
							<Link href="/projects">&larr; All projects</Link>
						</nav>

						<header className="case-header">
							{data.tracks && data.tracks.length > 0 && (
								<p className="case-tracks">
									{data.tracks.map(t => TRACK_LABELS[t]).join(' · ')}
								</p>
							)}
							<h1 className="case-title">{data.name}</h1>
							<Text as="p" value={data.summary} className="case-summary" />
							{meta.length > 0 && (
								<dl className="case-meta">
									{meta.map(([k, v]) => (
										<div key={k} className="case-meta-item">
											<dt>{k}</dt>
											<dd>
												<Text value={v as string} />
											</dd>
										</div>
									))}
								</dl>
							)}
						</header>

						{sections.length > 1 && (
							<nav className="case-toc" aria-label="On this page">
								<span className="case-toc-label">Jump to</span>
								<ul className="case-toc-list">
									{sections.map(s => (
										<li key={s.id}>
											<a
												href={`#${s.id}`}
												aria-current={
													activeSection === s.id ? 'location' : undefined
												}
												onClick={() =>
													setActiveState(prev =>
														prev.id === s.id && prev.slug === data.slug
															? prev
															: { slug: data.slug, id: s.id }
													)
												}
											>
												{s.label}
											</a>
										</li>
									))}
								</ul>
							</nav>
						)}

						<div className={`case-body ${media.length > 0 ? 'has-media' : ''}`}>
							{media.length > 0 && (
								<section
									id="media"
									aria-label="Project media"
									className="case-media case-section"
								>
									<MediaCarouselWrapper media={media} slug={data.slug} />
								</section>
							)}

							<div className="case-main">
								{caseFields.length > 0 ? (
									<div className="case-sections">
										{caseFields.map(([k, label]) => (
											<section
												key={k}
												id={`case-${String(k)}`}
												className={`case-section ${k === 'result' ? 'is-result' : ''}`}
											>
												<h2>{label}</h2>
												<Text
													as="p"
													value={data[k] as string}
													className="case-prose"
												/>
											</section>
										))}
									</div>
								) : (
									<section id="overview" className="case-section">
										<h2>Overview</h2>
										<p className="case-prose">{data.description}</p>
									</section>
								)}

								{hasTech && (
									<section id="technologies" className="case-section">
										<h2>Technologies</h2>
										<div className="case-tech-wrap">
											<Technologies tech={data.technologies || []} inverted />
										</div>
									</section>
								)}

								{hasLinks && (
									<section id="links" className="case-section">
										<h2>Links</h2>
										<div className="case-links-wrap">
											<ProjectLinks
												link={data.link}
												website={data.website}
												github={visible(data.github)}
											/>
										</div>
									</section>
								)}
							</div>
						</div>

						<nav className="case-pager" aria-label="Case study navigation">
							<div className="case-pager-slot">
								{prev && (
									<Link
										href={`/projects/${prev.slug}`}
										className="case-pager-link"
									>
										<span className="case-pager-dir">&larr; Previous</span>
										<span className="case-pager-name">{prev.name}</span>
									</Link>
								)}
							</div>
							<Link href="/projects" className="case-pager-all">
								All projects
							</Link>
							<div className="case-pager-slot is-next">
								{next && (
									<Link
										href={`/projects/${next.slug}`}
										className="case-pager-link"
									>
										<span className="case-pager-dir">Next &rarr;</span>
										<span className="case-pager-name">{next.name}</span>
									</Link>
								)}
							</div>
						</nav>
					</article>
				</main>
			</div>
		</>
	);
}
