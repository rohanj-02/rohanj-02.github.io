import Head from 'next/head';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getEarlierProjects, getRecentProjects } from '@/lib/projects';
import { ProjectSlug, Track, TRACK_LABELS } from '@/types/project';
import { ArrowIcon, TrackIcon } from '@/components/Home/icons';
import { visible } from '@/lib/placeholder';
import { SITE_URL } from '@/data/site';

type ArchiveFilter = 'all' | Track | 'earlier';

const ARCHIVE_FILTERS: { id: ArchiveFilter; label: string }[] = [
	{ id: 'all', label: 'All projects' },
	{ id: 'ai-engineering', label: TRACK_LABELS['ai-engineering'] },
	{ id: 'nlp', label: TRACK_LABELS.nlp },
	{ id: 'robotics', label: TRACK_LABELS.robotics },
	{ id: 'earlier', label: 'Earlier work' },
];

const HASH_ALIAS: Record<string, ArchiveFilter> = {
	all: 'all',
	ai: 'ai-engineering',
	'ai-engineering': 'ai-engineering',
	ml: 'ai-engineering',
	nlp: 'nlp',
	robotics: 'robotics',
	vision: 'robotics',
	earlier: 'earlier',
};

const HASH_FOR: Record<ArchiveFilter, string> = {
	all: '',
	'ai-engineering': '#track=ai',
	nlp: '#track=nlp',
	robotics: '#track=robotics',
	earlier: '#track=earlier',
};

function filterFromHash(hash: string): ArchiveFilter | null {
	const m = hash.match(/track=([\w-]+)/);
	if (!m) return null;
	return HASH_ALIAS[m[1].toLowerCase()] ?? 'all';
}

function ArchiveIcon() {
	return (
		<svg
			width="14"
			height="14"
			viewBox="0 0 14 14"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
			aria-hidden="true"
		>
			<rect x="2" y="2.5" width="10" height="3" />
			<path d="M3 5.5v6h8v-6" />
			<path d="M5.5 8h3" />
		</svg>
	);
}

function ArchiveCard({
	project,
	compact = false,
}: {
	project: ProjectSlug;
	compact?: boolean;
}) {
	const blurb = visible(project.summary) || project.description;
	const meta = [visible(project.year), visible(project.context)]
		.filter(Boolean)
		.join(' · ');
	const trackText = (project.tracks || [])
		.map(t => TRACK_LABELS[t])
		.join(' · ');
	const tech = (project.technologies || []).slice(0, compact ? 4 : 6);

	return (
		<li className={compact ? 'archive-card is-compact' : 'archive-card'}>
			<Link href={`/projects/${project.slug}`} className="archive-card-link">
				<div className="archive-card-body">
					{(trackText || meta) && (
						<p className="archive-meta">
							{trackText && <span className="archive-tracks">{trackText}</span>}
							{trackText && meta && <span aria-hidden="true"> · </span>}
							{meta && <span>{meta}</span>}
						</p>
					)}
					<h3>{project.name}</h3>
					<p className="archive-blurb">{blurb}</p>
					{tech.length > 0 && (
						<ul className="archive-tech" aria-label="Technologies">
							{tech.map(t => (
								<li key={t}>{t}</li>
							))}
						</ul>
					)}
					<span className="archive-cta">
						Read case study <ArrowIcon />
					</span>
				</div>
			</Link>
		</li>
	);
}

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
	const [filter, setFilterState] = useState<ArchiveFilter>('all');

	const setFilter = useCallback((next: ArchiveFilter, focusAll = false) => {
		setFilterState(next);
		const { pathname, search } = window.location;
		history.replaceState(null, '', `${pathname}${search}${HASH_FOR[next]}`);
		if (focusAll) {
			document
				.querySelector<HTMLButtonElement>('.tabs button[data-track="all"]')
				?.focus();
		}
	}, []);

	useEffect(() => {
		const syncHash = () => {
			const hash = window.location.hash;
			if (!hash) {
				setFilterState('all');
				return;
			}
			const parsed = filterFromHash(hash);
			if (parsed) setFilterState(parsed);
		};
		syncHash();
		window.addEventListener('hashchange', syncHash);
		return () => window.removeEventListener('hashchange', syncHash);
	}, []);

	const totalCount = recent.length + earlier.length;

	const filteredRecent = useMemo(() => {
		if (filter === 'all') return recent;
		if (filter === 'earlier') return [];
		return recent.filter(p => (p.tracks || []).includes(filter));
	}, [recent, filter]);

	const filteredEarlier = useMemo(() => {
		if (filter === 'all' || filter === 'earlier') return earlier;
		return earlier.filter(p => (p.tracks || []).includes(filter));
	}, [earlier, filter]);

	const visibleCount = filteredRecent.length + filteredEarlier.length;
	const activeLabel =
		ARCHIVE_FILTERS.find(f => f.id === filter)?.label ?? 'All projects';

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
			<div className="fl">
				<main className="paper">
					<div className="page archive-page">
						<div className="head">
							<div>
								<h1 className="archive-title">Projects archive</h1>
							</div>
							<p>
								Recent work across AI engineering, NLP, and robotics, plus
								earlier software projects. Pick a tab for your track.
							</p>
						</div>

						<div
							className="tabs"
							role="group"
							aria-label="Filter projects by category"
						>
							{ARCHIVE_FILTERS.map(f => (
								<button
									key={f.id}
									type="button"
									data-track={f.id}
									aria-pressed={filter === f.id}
									onClick={() => setFilter(f.id)}
								>
									{f.id === 'earlier' ? (
										<ArchiveIcon />
									) : (
										<TrackIcon track={f.id} />
									)}
									<span>{f.label}</span>
								</button>
							))}
						</div>

						<p className="count">
							<span aria-live="polite">
								{filter === 'all'
									? `Showing all ${totalCount} projects`
									: `Showing ${visibleCount} of ${totalCount} projects: ${activeLabel}`}
							</span>
							{filter !== 'all' && (
								<button
									type="button"
									className="count-reset"
									onClick={() => setFilter('all', true)}
								>
									Show all projects
								</button>
							)}
						</p>

						{visibleCount === 0 ? (
							<div className="archive-empty" role="status">
								<p>No projects match the {activeLabel} filter yet.</p>
								<button
									type="button"
									className="archive-empty-btn"
									onClick={() => setFilter('all', true)}
								>
									Show all projects
								</button>
							</div>
						) : (
							<>
								{filteredRecent.length > 0 && (
									<section
										className="archive-section"
										aria-labelledby="recent-work-h"
									>
										<h2 id="recent-work-h" className="archive-section-h">
											Recent work
										</h2>
										<ul className="archive-grid">
											{filteredRecent.map(proj => (
												<ArchiveCard key={proj.slug} project={proj} />
											))}
										</ul>
									</section>
								)}

								{filteredEarlier.length > 0 && (
									<section
										className="archive-section"
										aria-labelledby="earlier-work-h"
									>
										<h2 id="earlier-work-h" className="archive-section-h">
											Earlier work (2020–2021)
										</h2>
										<ul className="archive-grid is-compact">
											{filteredEarlier.map(proj => (
												<ArchiveCard key={proj.slug} project={proj} compact />
											))}
										</ul>
									</section>
								)}
							</>
						)}
					</div>
				</main>
			</div>
		</>
	);
}
