import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import {
	AdjacentProject,
	getAdjacentProjects,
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

export const getStaticPaths: GetStaticPaths = async () => ({
	paths: getAllProjectSlugs(),
	fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
	const slug = String(params?.slug);
	const { prev, next } = getAdjacentProjects(slug);
	return {
		props: {
			data: getProjectData(slug),
			prev,
			next,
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

type SectionNavItem = {
	id: string;
	label: string;
};

export default function Project({
	data,
	prev,
	next,
	related,
}: {
	data: ProjectSlug;
	prev: AdjacentProject | null;
	next: AdjacentProject | null;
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

	const tocRef = useRef<HTMLElement>(null);
	const scrollLockRef = useRef<{
		active: boolean;
		idleTimer: number | null;
		maxTimer: number | null;
		controller: AbortController | null;
	}>({
		active: false,
		idleTimer: null,
		maxTimer: null,
		controller: null,
	});

	const unlockScrollSpy = useCallback(() => {
		scrollLockRef.current.active = false;
		if (scrollLockRef.current.idleTimer !== null) {
			window.clearTimeout(scrollLockRef.current.idleTimer);
			scrollLockRef.current.idleTimer = null;
		}
		if (scrollLockRef.current.maxTimer !== null) {
			window.clearTimeout(scrollLockRef.current.maxTimer);
			scrollLockRef.current.maxTimer = null;
		}
		scrollLockRef.current.controller?.abort();
		scrollLockRef.current.controller = null;
	}, []);

	const handleTocClick = useCallback(
		(id: string) => {
			setActiveState(prev =>
				prev.id === id && prev.slug === data.slug
					? prev
					: { slug: data.slug, id }
			);
			if (typeof window === 'undefined') return;
			unlockScrollSpy();
			const controller = new AbortController();
			scrollLockRef.current.active = true;
			scrollLockRef.current.controller = controller;
			const { signal } = controller;
			const scheduleIdleUnlock = (delay: number) => {
				if (scrollLockRef.current.idleTimer !== null) {
					window.clearTimeout(scrollLockRef.current.idleTimer);
				}
				scrollLockRef.current.idleTimer = window.setTimeout(
					unlockScrollSpy,
					delay
				);
			};
			window.addEventListener(
				'scroll',
				() => {
					scheduleIdleUnlock(150);
				},
				{ passive: true, signal }
			);
			window.addEventListener('scrollend', unlockScrollSpy, {
				once: true,
				signal,
			});
			window.addEventListener('wheel', unlockScrollSpy, {
				once: true,
				passive: true,
				signal,
			});
			window.addEventListener('touchstart', unlockScrollSpy, {
				once: true,
				passive: true,
				signal,
			});
			scheduleIdleUnlock(200);
			scrollLockRef.current.maxTimer = window.setTimeout(unlockScrollSpy, 2500);
		},
		[data.slug, unlockScrollSpy]
	);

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
				document.documentElement.scrollHeight - 20;

		const mobileQuery = window.matchMedia('(max-width: 860px)');
		let io: IntersectionObserver | null = null;

		const observeSections = () => {
			io?.disconnect();
			const els = ids
				.map(id => document.getElementById(id))
				.filter((el): el is HTMLElement => el !== null);
			const computedMargin = els[0]
				? parseFloat(window.getComputedStyle(els[0]).scrollMarginTop)
				: NaN;
			const topMargin =
				Number.isFinite(computedMargin) && computedMargin > 0
					? Math.round(computedMargin)
					: mobileQuery.matches
						? 140
						: 156;
			const rootMargin = `-${topMargin}px 0px -55% 0px`;
			io = new IntersectionObserver(
				entries => {
					if (scrollLockRef.current.active) return;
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
				{ rootMargin }
			);
			els.forEach(el => io?.observe(el));
		};

		observeSections();
		mobileQuery.addEventListener('change', observeSections);

		const onScroll = () => {
			if (scrollLockRef.current.active) return;
			if (isNearBottom() && lastId) {
				updateActive(lastId);
			}
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			io?.disconnect();
			mobileQuery.removeEventListener('change', observeSections);
			window.removeEventListener('scroll', onScroll);
			unlockScrollSpy();
		};
	}, [data.slug, spiedKey, unlockScrollSpy]);

	useEffect(() => {
		const nav = tocRef.current;
		if (!nav || nav.scrollWidth <= nav.clientWidth) return;
		const activeLink = nav.querySelector<HTMLAnchorElement>(
			'a[aria-current="location"]'
		);
		if (!activeLink) return;
		const navRect = nav.getBoundingClientRect();
		const linkRect = activeLink.getBoundingClientRect();
		const linkCenter =
			linkRect.left - navRect.left + nav.scrollLeft + linkRect.width / 2;
		const targetLeft = Math.max(
			0,
			Math.min(
				nav.scrollWidth - nav.clientWidth,
				linkCenter - nav.clientWidth / 2
			)
		);
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;
		nav.scrollTo({
			left: targetLeft,
			behavior: reducedMotion ? 'auto' : 'smooth',
		});
	}, [activeSection, data.slug]);

	return (
		<>
			<SeoHead
				title={title}
				description={metaDesc}
				path={`/projects/${data.slug}`}
			/>
			<JsonLd data={jsonLd} />
			<div className="fl">
				<main id="main-content" tabIndex={-1} className="paper scroll-mt-20">
					<article className="page case-page">
						<nav className="case-crumb" aria-label="Breadcrumb">
							<ol>
								<li>
									<Link href="/">Home</Link>
								</li>
								<li aria-hidden="true">/</li>
								<li>
									<Link href="/projects">Projects</Link>
								</li>
								<li aria-hidden="true">/</li>
								<li aria-current="page" className="case-crumb-current">
									{data.name}
								</li>
							</ol>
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
							<nav ref={tocRef} className="case-toc" aria-label="On this page">
								<span className="case-toc-label">Jump to</span>
								<ul className="case-toc-list">
									{sections.map(s => (
										<li key={s.id}>
											<a
												href={`#${s.id}`}
												aria-current={
													activeSection === s.id ? 'location' : undefined
												}
												onClick={() => handleTocClick(s.id)}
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
									<MediaCarouselWrapper
										media={media}
										slug={data.slug}
										projectName={data.name}
										mediaMeta={data.mediaMeta}
									/>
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
						{related.length > 0 && (
							<section
								aria-labelledby="related-projects-heading"
								className="case-related"
							>
								<div className="case-related-head">
									<h2 id="related-projects-heading">More projects</h2>
									<Link href="/projects" className="case-related-all">
										View all projects &rarr;
									</Link>
								</div>
								<ul className="case-related-grid">
									{related.map(item => (
										<li key={item.slug}>
											<Link
												href={`/projects/${item.slug}`}
												className="case-related-card"
											>
												<h3>{item.name}</h3>
												<p>{visible(item.summary) || item.description}</p>
											</Link>
										</li>
									))}
								</ul>
							</section>
						)}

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
