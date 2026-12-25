import { CSSProperties, useEffect, useRef, useState } from 'react';
import { at, CaseFigure, usePlayOnce } from '@/components/ExpenseFigures';
import { beam, overrule, quiz } from '@/data/judge-figures';
import { EASE_OUT, prefersReducedMotion } from '@/lib/motion';

/** Home page: one gavel strike per reviewer lands the ten verdicts it overruled. */
export function OverruleFigure() {
	const { ref, anim } = usePlayOnce<SVGSVGElement>();
	const rows = overrule.map(r => ({
		...r,
		right: r.marks.filter(Boolean).length,
	}));
	return (
		<svg
			ref={ref}
			className="xf overrule"
			data-anim={anim}
			viewBox="0 0 320 156"
			role="img"
			aria-labelledby="overrulet"
		>
			<title id="overrulet">
				{`Of every 10 verdicts it overruled, ${rows
					.map(r => `${r.name} got about ${r.right} right`)
					.join(' and ')}.`}
			</title>
			{rows.map((r, row) => {
				const start = 0.2 + row * 1.6;
				const hit = start + 0.5;
				return (
					<g key={r.name} transform={`translate(0 ${row * 86})`}>
						<text x="0" y="12" fontWeight="600">
							{r.name} overrules
						</text>
						<text
							x="320"
							y="12"
							textAnchor="end"
							fontWeight="600"
							className={`xf-in ${r.right < 5 ? 'low' : ''}`}
							style={at(hit + 0.5)}
						>
							{r.right} of 10 right
						</text>
						<g transform="translate(286 0)">
							<g className="xf-strike" style={at(start)}>
								<path d="M6 21h12v17H6z" />
								<path d="M18 29.5h16" className="handle" />
							</g>
						</g>
						{r.marks.map((ok, i) => {
							const x = i * 32.8;
							return (
								<g key={i}>
									<rect
										x={x + 0.7}
										y="42.7"
										width="23.1"
										height="23.1"
										className="blank"
									/>
									<g
										className={`xf-stamp ${ok ? '' : 'low'}`}
										style={at(hit + (9 - i) * 0.02)}
									>
										<rect x={x} y="42" width="24.5" height="24.5" />
										<path
											d={
												ok
													? `M${x + 6.5} 54.5l4 4 7.5-8`
													: `M${x + 7.5} 49.5l9.5 9.5m0-9.5l-9.5 9.5`
											}
											className="mark"
										/>
									</g>
								</g>
							);
						})}
					</g>
				);
			})}
		</svg>
	);
}

type Pick = 'A' | 'B';
const PICKS: Pick[] = ['A', 'B'];

/** Write-up, Problem: the visitor picks an answer, then the author tags trade places. */
export function QuizFigure() {
	const [pick, setPick] = useState<Pick>();
	const [swapped, setSwapped] = useState(false);
	const [done, setDone] = useState(false);
	const tags = useRef<Record<Pick, HTMLSpanElement | null>>({
		A: null,
		B: null,
	});
	const timers = useRef<number[]>([]);

	const stop = () => {
		timers.current.forEach(t => window.clearTimeout(t));
		timers.current = [];
	};
	useEffect(() => stop, []);

	const reset = () => {
		stop();
		setPick(undefined);
		setSwapped(false);
		setDone(false);
	};

	/** Each tag slides in from where the other one was. */
	const swap = () => {
		setSwapped(true);
		const { A, B } = tags.current;
		if (!A || !B || prefersReducedMotion()) return;
		const a = A.getBoundingClientRect();
		const b = B.getBoundingClientRect();
		const slide = (el: HTMLElement, x: number, y: number) =>
			el.animate(
				[{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
				{ duration: 700, easing: EASE_OUT }
			);
		slide(A, b.left - a.left, b.top - a.top);
		slide(B, a.left - b.left, a.top - b.top);
	};

	const choose = (p: Pick) => {
		reset();
		setPick(p);
		const still = prefersReducedMotion();
		timers.current = [
			window.setTimeout(swap, still ? 0 : 400),
			window.setTimeout(() => setDone(true), still ? 0 : 1200),
		];
	};

	return (
		<figure className="xf quiz">
			<p>
				Which answer is better? <strong>{quiz.question}</strong>
			</p>
			<div className="quiz-answers">
				{PICKS.map((p, i) => {
					const tag = swapped ? 1 - i : i;
					return (
						<div
							key={p}
							className={`quiz-card ${pick === p ? 'is-picked' : ''}`}
						>
							<span
								ref={el => {
									tags.current[p] = el;
								}}
								className={`quiz-tag t${tag}`}
							>
								{quiz.tags[tag]}
							</span>
							<p>{quiz.answers[p]}</p>
							<button
								type="button"
								aria-pressed={pick === p}
								onClick={() => choose(p)}
							>
								Pick {p}
							</button>
						</div>
					);
				})}
			</div>
			<p className="quiz-out" aria-live="polite" aria-atomic="true">
				{done && pick && (
					<>
						<strong>
							Same answers, tags swapped. Would you still pick {pick}?
						</strong>{' '}
						{quiz.right} is right, whoever wrote it. {quiz.finding}
					</>
				)}
			</p>
			<noscript>
				<p>
					{quiz.right} is right, whoever wrote it. {quiz.finding}
				</p>
			</noscript>
			<figcaption>
				<span>{quiz.caption}</span>
				{done && (
					<button
						type="button"
						className="xf-replay quiz-again"
						onClick={reset}
					>
						Try again
					</button>
				)}
			</figcaption>
		</figure>
	);
}

// The beam is drawn to scale: its ends sit UNIT px per point above or below the zero line.
const UNIT = 4;
const REACH = 260;
const ZERO = 50;
const [up, down] = beam.sides.map(s => s.points);
const MIDDLE = ZERO - ((up + down) / 2) * UNIT;
const RISE = ((up - down) / 2) * UNIT;
const TILT = (Math.atan2(RISE, REACH) * 180) / Math.PI;
const HALF = Math.hypot(REACH, RISE);

const signed = (n: number) => `${n < 0 ? '−' : '+'}${Math.abs(n).toFixed(1)}`;

/** Write-up, Result: a note about the bias helps on one side and costs as much on the other. */
export function BeamFigure() {
	return (
		<CaseFigure name="beam" caption={beam.caption}>
			<p className="beam-note xf-drop" style={at(0.3)}>
				{beam.note}
			</p>
			<svg viewBox="0 0 600 106" aria-hidden="true">
				<path d={`M0 ${ZERO}H600`} className="zero" />
				<path d="M300 56l-17 30h34z" className="pivot" />
				<g
					className="xf-tilt"
					style={
						{
							...at(0.8),
							transform: `rotate(${TILT.toFixed(2)}deg)`,
							transformOrigin: `300px ${MIDDLE.toFixed(2)}px`,
						} as CSSProperties
					}
				>
					<path
						d={`M${(300 - HALF).toFixed(2)} ${MIDDLE.toFixed(2)}h${(HALF * 2).toFixed(2)}`}
						className="bar"
					/>
					<circle cx={(300 - HALF).toFixed(2)} cy={MIDDLE.toFixed(2)} r="8" />
					<circle
						cx={(300 + HALF).toFixed(2)}
						cy={MIDDLE.toFixed(2)}
						r="8"
						className="low"
					/>
				</g>
			</svg>
			<ul>
				{beam.sides.map((s, i) => (
					<li key={s.label} className="xf-in" style={at(1.6 + i * 0.3)}>
						<b>{signed(s.points)}</b>
						<span>{s.label}</span>
					</li>
				))}
			</ul>
			<p className="beam-net xf-in" style={at(2.5)}>
				<strong>{beam.net}</strong>
			</p>
		</CaseFigure>
	);
}
