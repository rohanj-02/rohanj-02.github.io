import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import { merge, tiers, trace } from '@/data/expense-figures';
import { prefersReducedMotion } from '@/lib/motion';

/** Start time of one part of a figure; the animations are in styles/motion.css. */
export const at = (seconds: number) =>
	({ '--at': `${seconds.toFixed(2)}s` }) as CSSProperties;

/**
 * Plays a figure once, when it first scrolls into view. The finished figure is what renders by
 * default; only a figure still below the fold is wound back to its start ("armed").
 */
export function usePlayOnce<T extends Element>() {
	const ref = useRef<T>(null);
	const [anim, setAnim] = useState<'armed' | 'playing'>();
	const [run, setRun] = useState(0);

	useEffect(() => {
		const el = ref.current;
		if (!el || prefersReducedMotion() || !('IntersectionObserver' in window))
			return;
		let first = true;
		const io = new IntersectionObserver(
			([e]) => {
				if (first) {
					first = false;
					if (e.boundingClientRect.top < window.innerHeight) io.disconnect();
					else setAnim('armed');
				} else if (e.intersectionRatio >= 0.5) {
					setAnim('playing');
					io.disconnect();
				}
			},
			{ threshold: [0, 0.5] }
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const replay = () => {
		setRun(r => r + 1);
		setAnim('playing');
	};
	return { ref, anim, run, replay };
}

/** A write-up figure with a caption and a Replay button. */
export function CaseFigure({
	name,
	caption,
	children,
}: {
	name: string;
	caption: string;
	children: ReactNode;
}) {
	const { ref, anim, run, replay } = usePlayOnce<HTMLElement>();
	return (
		<figure ref={ref} className={`xf ${name}`} data-anim={anim}>
			{/* A new key restarts the CSS animations. */}
			<div key={run}>{children}</div>
			<figcaption>
				<span>{caption}</span>
				<button type="button" className="xf-replay" onClick={replay}>
					Replay<span className="vh"> the animation</span>
				</button>
			</figcaption>
		</figure>
	);
}

// Where the three emails end up (tucked behind the statement line) and where they start.
const EMAIL_SLIPS = [
	{ x: 6, y: 10, from: [-6, 30] },
	{ x: 12, y: 16, from: [-12, 60] },
	{ x: 18, y: 22, from: [-18, 90] },
];

/** Home page: three emails and a statement line become one expense. */
export function MergeFigure() {
	const { ref, anim } = usePlayOnce<SVGSVGElement>();
	return (
		<svg
			ref={ref}
			className="xf"
			data-anim={anim}
			viewBox="-1 2 306 140"
			role="img"
			aria-labelledby="merget"
		>
			<title id="merget">
				Made-up example: an order email, a shipping email and a card alert all
				attach to one statement line, which becomes one expense of $34.99.
			</title>
			{merge.emails
				.map((text, i) => {
					const { x, y, from } = EMAIL_SLIPS[i];
					return (
						<g
							key={text}
							className="xf-gather"
							style={
								{
									'--dx': `${from[0]}px`,
									'--dy': `${from[1]}px`,
								} as CSSProperties
							}
						>
							<rect x={x} y={y} width="264" height="28" className="slip" />
							<text x={x + 10} y={y + 18.5}>
								{text}
							</text>
						</g>
					);
				})
				.reverse()}
			<rect x="0" y="4" width="264" height="28" className="slip is-row" />
			<text x="10" y="22.5" className="on">
				{merge.statement.text}
			</text>
			<text x="254" y="22.5" textAnchor="end" className="on">
				{merge.statement.amount}
			</text>
			<g className="xf-in" style={at(2.2)}>
				<path d="M20 58v36M14 88l6 6 6-6" className="hot" />
				<text x="36" y="80">
					{merge.link}
				</text>
			</g>
			<g className="xf-in" style={at(2.5)}>
				<rect x="0" y="103" width="264" height="36" className="hot" />
				<text x="10" y="125.5" fontWeight="600">
					{merge.expense.label}
				</text>
				<text x="254" y="125.5" textAnchor="end" fontWeight="600">
					{merge.expense.amount}
				</text>
			</g>
		</svg>
	);
}

/** Write-up, Approach: the agent works out one unclear row. */
export function TraceFigure() {
	return (
		<CaseFigure name="trace" caption={trace.caption}>
			<p className="trace-row">
				<span>{trace.row.date}</span>
				<span>{trace.row.text}</span>
				<span>{trace.row.amount}</span>
				<em>unknown</em>
			</p>
			<div className="trace-work">
				<ol>
					{trace.steps.map((s, i) => (
						<li key={s} className="xf-in" style={at(0.5 + i * 0.6)}>
							{s}
						</li>
					))}
				</ol>
				<div className="trace-mail xf-in" style={at(2.4)}>
					<strong>{trace.email.title}</strong>
					<p>{trace.email.body}</p>
				</div>
			</div>
			<p className="trace-out xf-in" style={at(3.3)}>
				<strong>Suggests {trace.suggestion}</strong> from that email; held for
				review before saving.
			</p>
		</CaseFigure>
	);
}

const COLS = 27;
/** When each tier's dots start, and how long they take to fill in. */
const WAVES = [
	{ start: 0.2, length: 0.4 },
	{ start: 1.1, length: 0.8 },
	{ start: 2.4, length: 0.7 },
];

/** Write-up, Result: what each tier got right, one dot per row. */
export function TiersFigure() {
	const { total, steps } = tiers;
	return (
		<CaseFigure name="tiers" caption={tiers.caption}>
			<svg
				viewBox={`0 0 ${COLS * 22} ${Math.ceil(total / COLS) * 22}`}
				aria-hidden="true"
			>
				{Array.from({ length: total }, (_, i) => {
					const tier = steps.findIndex(s => i < s.right);
					const dot = {
						cx: 11 + (i % COLS) * 22,
						cy: 11 + Math.floor(i / COLS) * 22,
					};
					if (tier < 0)
						return <circle key={i} {...dot} r="6.2" className="miss" />;
					const from = tier ? steps[tier - 1].right : 0;
					const { start, length } = WAVES[tier];
					const share = (i - from) / (steps[tier].right - from);
					return (
						<circle
							key={i}
							{...dot}
							r="7"
							className={`t${tier} xf-in`}
							style={at(start + share * length)}
						/>
					);
				})}
			</svg>
			<ol>
				{steps.map((s, i) => (
					<li
						key={s.label}
						className={`t${i} xf-in`}
						style={at(WAVES[i].start)}
					>
						<b>{Math.round((s.right / total) * 100)}%</b>
						<span>{s.label}</span>
						<small>
							{s.right} of {total} rows
						</small>
					</li>
				))}
			</ol>
		</CaseFigure>
	);
}
