import { useEffect } from 'react';
import Hero from '@/components/Home/Hero';
import WorkLedger from '@/components/Home/WorkLedger';
import ExperienceLedger from '@/components/Home/ExperienceLedger';
import ContactBand from '@/components/Home/ContactBand';
import useReveal from '@/components/Home/useReveal';
import { useTrackHashFilter } from '@/lib/useTrackHashFilter';
import SeoHead from '@/components/SEO/SeoHead';
import JsonLd from '@/components/SEO/JsonLd';
import { buildHomeJsonLd } from '@/lib/schema';
import { truncateMetaDescription } from '@/lib/seo';
import { profile } from '@/data/site';

const TITLE = `${profile.name} | AI systems, NLP and software engineering`;
const META_DESCRIPTION = truncateMetaDescription(profile.description);
const HOME_JSON_LD = buildHomeJsonLd(TITLE);
// Section heads, ledger rows and the contact band rise in once as they reach the screen.
const REVEAL = '.fl .head, .fl ol.ledger > li, .fl .contact .wrap';

export default function Home() {
	const [track, setTrack] = useTrackHashFilter();
	useReveal(REVEAL);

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
			<SeoHead title={TITLE} description={META_DESCRIPTION} />
			<JsonLd data={HOME_JSON_LD} />
			<div className="fl">
				<Hero />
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
