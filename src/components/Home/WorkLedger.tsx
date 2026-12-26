import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ledger, workSection, LedgerEntry } from '@/data/home';
import { socials } from '@/data/site';
import { TRACK_LABELS } from '@/types/project';
import Diagram from './Diagram';
import { MergeFigure } from '@/components/ExpenseFigures';
import { OverruleFigure } from '@/components/JudgeFigures';
import { LandingsFigure } from '@/components/RunFigures';
import { ArrowIcon, ExternalIcon, TrackIcon } from './icons';
import {
	FILTERS,
	TrackFilter,
	filterLabel,
	matches,
	countFor,
	TOTAL,
} from './tracks';
import { EASE_IN, EASE_OUT, prefersReducedMotion } from '@/lib/motion';

const github = socials.find(s => s.kind === 'github');

function Row({ e, hidden }: { e: LedgerEntry; hidden: boolean }) {
	const trackText = e.tracks.map(t => TRACK_LABELS[t]).join(' · ');
	return (
		<li id={`p-${e.key}`} hidden={hidden}>
			<div className="c-when">
				<span className="d">{e.when}</span>
				<span>{e.where}</span>
				<span className="sym" title={trackText}>
					{e.tracks.map(t => (
						<TrackIcon key={t} track={t} />
					))}
					<span className="vh">Tracks: {trackText}</span>
				</span>
			</div>
			<div className="c-what">
				<h3 tabIndex={-1}>{e.title}</h3>
				<p>{e.what}</p>
				{e.role && <p className="role">My part: {e.role}</p>}
			</div>
			<div className="c-show">
				<p className="lab">
					{e.kind === 'result' ? 'What it showed' : 'Where it stands'}
				</p>
				{e.showed && <p className="showed">{e.showed}</p>}
				{e.rest && <p className="rest">{e.rest}</p>}
				{e.diagram && (
					<figure className="art">
						{e.diagram === 'merge' ? (
							<MergeFigure />
						) : e.diagram === 'overrule' ? (
							<OverruleFigure />
						) : e.diagram === 'landings' ? (
							<LandingsFigure />
						) : (
							<Diagram kind={e.diagram} />
						)}
						{e.caption && <figcaption>{e.caption}</figcaption>}
					</figure>
				)}
				{e.numbers && (
					<figure className="art wide">
						<div className="nums">
							{e.numbers.map((group, i) => (
								<dl key={i}>
									{group.map(n => (
										<div key={n.label}>
											<dt>{n.label}</dt>
											<dd>{n.value}</dd>
										</div>
									))}
								</dl>
							))}
						</div>
					</figure>
				)}
				<p className="links">
					{e.links.map((l, i) => (
						<a
							key={l.href}
							className={i === 0 ? 'go' : undefined}
							href={l.href}
						>
							{l.label} {l.external ? <ExternalIcon /> : <ArrowIcon />}
						</a>
					))}
				</p>
			</div>
		</li>
	);
}

export default function WorkLedger({
	track,
	setTrack,
}: {
	track: TrackFilter;
	setTrack: (t: TrackFilter, focusAll?: boolean) => void;
}) {
	// The tabs and the count follow `track` at once; the rows follow `shown`, which catches up
	// after rows that no longer match have faded out. Rows that stay then slide into their new
	// places and new ones fade in (FLIP), so a filter change reads as the list re-sorting.
	const [shown, setShown] = useState(track);
	const listRef = useRef<HTMLOListElement>(null);
	const before = useRef<Map<Element, number> | null>(null);
	const exits = useRef<Animation[]>([]);
	const gen = useRef(0);
	const mountedAt = useRef(0);
	const trackRef = useRef(track);

	useEffect(() => {
		mountedAt.current = performance.now();
		return () => {
			gen.current++;
			exits.current.forEach(a => a.cancel());
			exits.current = [];
		};
	}, []);

	useLayoutEffect(() => {
		trackRef.current = track;
	}, [track]);

	useLayoutEffect(() => {
		const list = listRef.current;
		const was = before.current;
		before.current = null;
		exits.current.forEach(a => a.cancel());
		exits.current = [];
		if (!list) return;
		const visible = (Array.from(list.children) as HTMLElement[]).filter(
			el => !el.hidden
		);
		visible.forEach(el => el.classList.remove('rv'));
		if (!was || trackRef.current !== shown) return;
		let n = 0;
		visible.forEach(el => {
			const top = was.get(el);
			if (top === undefined) {
				el.animate(
					[
						{ opacity: 0, transform: 'translateY(12px)' },
						{ opacity: 1, transform: 'none' },
					],
					{
						duration: 380,
						delay: 90 + Math.min(n++ * 50, 200),
						easing: EASE_OUT,
						fill: 'backwards',
					}
				);
				return;
			}
			const dy = top - el.getBoundingClientRect().top;
			if (Math.abs(dy) > 1)
				el.animate(
					[{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
					{ duration: 420, easing: EASE_OUT }
				);
		});
	}, [shown]);

	useLayoutEffect(() => {
		const id = ++gen.current;
		exits.current.forEach(a => a.cancel());
		exits.current = [];
		before.current = null;
		if (track === shown) return;
		const list = listRef.current;
		const box = list?.getBoundingClientRect();
		const instant =
			!list ||
			!box ||
			typeof list.animate !== 'function' ||
			prefersReducedMotion() ||
			// A #track= link on load, or a list scrolled out of sight: just switch.
			performance.now() - mountedAt.current < 800 ||
			box.bottom < 0 ||
			box.top > window.innerHeight;
		if (instant) {
			setShown(track);
			return;
		}
		const rows = Array.from(list.children) as HTMLElement[];
		const visible = rows.filter(el => !el.hidden);
		before.current = new Map(
			visible.map(el => [el, el.getBoundingClientRect().top])
		);
		const leaving = visible.filter(
			el => !matches(track, ledger[rows.indexOf(el)].tracks)
		);
		if (!leaving.length) {
			setShown(track);
			return;
		}
		exits.current = leaving.map(el =>
			el.animate(
				[
					{ opacity: 1, transform: 'none' },
					{ opacity: 0, transform: 'translateY(-6px)' },
				],
				{ duration: 150, easing: EASE_IN, fill: 'forwards' }
			)
		);
		Promise.all(exits.current.map(a => a.finished)).then(
			() => gen.current === id && setShown(track),
			() => {}
		);
	}, [track, shown]);

	return (
		<section className="paper" id="work" aria-labelledby="work-h">
			<div className="page">
				<div className="head">
					<h2 id="work-h">{workSection.title}</h2>
					<p>{workSection.intro}</p>
				</div>
				<div
					className="tabs"
					role="group"
					aria-label="Show projects for one track"
				>
					{FILTERS.map(t => (
						<button
							key={t}
							type="button"
							data-track={t}
							aria-pressed={track === t}
							onClick={() => setTrack(t)}
						>
							<TrackIcon track={t} />
							<span>{filterLabel(t)}</span>
						</button>
					))}
				</div>
				<p className="count">
					<span aria-live="polite">
						{track === 'all'
							? `Showing all ${TOTAL} projects`
							: `Showing ${countFor(track)} of ${TOTAL} projects: ${filterLabel(track)}`}
					</span>
					{track !== 'all' && (
						<a
							href="#work"
							onClick={ev => {
								ev.preventDefault();
								setTrack('all', true);
							}}
						>
							Show all work
						</a>
					)}
				</p>
				<div className="cols" aria-hidden="true">
					<span>When, where</span>
					<span>What I did</span>
					<span>What it showed</span>
				</div>
				<ol className="ledger" ref={listRef}>
					{ledger.map(e => (
						<Row key={e.key} e={e} hidden={!matches(shown, e.tracks)} />
					))}
				</ol>
				<p className="more">
					<Link href="/projects" className="more-archive">
						View all projects <ArrowIcon />
					</Link>
					{github && (
						<span>
							<span aria-hidden="true">· </span>
							{workSection.more} <a href={github.href}>GitHub</a>.
						</span>
					)}
				</p>
			</div>
		</section>
	);
}
