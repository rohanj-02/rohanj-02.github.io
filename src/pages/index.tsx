import Head from 'next/head';
import { useCallback, useEffect, useState } from 'react';
import Hero from '@/components/Home/Hero';
import WorkLedger from '@/components/Home/WorkLedger';
import ExperienceLedger from '@/components/Home/ExperienceLedger';
import ContactBand from '@/components/Home/ContactBand';
import { TrackFilter, hashFor, trackFromHash } from '@/components/Home/tracks';
import { profile, SITE_URL } from '@/data/site';

const TITLE = `${profile.name} | AI systems, NLP and software engineering`;

export default function Home() {
	const [track, setTrackState] = useState<TrackFilter>('all');

	const setTrack = useCallback((t: TrackFilter, focusAll = false) => {
		setTrackState(t);
		const { pathname, search } = window.location;
		history.replaceState(null, '', `${pathname}${search}${hashFor(t)}`);
		if (focusAll) {
			document
				.querySelector<HTMLButtonElement>('.tabs button[data-track="all"]')
				?.focus();
		}
	}, []);

	// A shared link such as rohan-jain.com/#track=nlp opens with that track selected.
	useEffect(() => {
		const fromHash = () => {
			const t = trackFromHash(window.location.hash);
			if (t) setTrackState(t);
		};
		fromHash();
		window.addEventListener('hashchange', fromHash);
		return () => window.removeEventListener('hashchange', fromHash);
	}, []);

	// A link to a project the current filter hides clears the filter first.
	useEffect(() => {
		const onClick = (ev: MouseEvent) => {
			const a = (ev.target as Element | null)?.closest?.('a[href^="#"]');
			if (!a) return;
			const id = a.getAttribute('href')!.slice(1);
			if (!id || id.startsWith('track=')) return;
			const el = document.getElementById(id);
			if (!el || !(el.hidden || el.closest('[hidden]'))) return;
			ev.preventDefault();
			setTrack('all');
			requestAnimationFrame(() => {
				const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
				el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
				el.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
			});
		};
		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, [setTrack]);

	return (
		<>
			<Head>
				<title>{TITLE}</title>
				<meta name="description" content={profile.description} key="desc" />
				<link rel="canonical" href={SITE_URL} key="canonical" />
				<meta property="og:title" content={TITLE} key="ogtitle" />
				<meta
					property="og:description"
					content={profile.description}
					key="ogdesc"
				/>
				<meta property="og:url" content={SITE_URL} key="ogurl" />
			</Head>
			<div className="fl">
				<Hero track={track} />
				<main>
					<WorkLedger track={track} setTrack={setTrack} />
					<ExperienceLedger />
					<ContactBand />
				</main>
				<div aria-live="polite" className="vh" id="live" />
			</div>
		</>
	);
}
