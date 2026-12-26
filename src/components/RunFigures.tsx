import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePlayOnce } from '@/components/ExpenseFigures';
import { home, loop, POSES, REACH, spot, stride } from '@/data/run-figures';
import { prefersReducedMotion, REDUCED_MOTION, watchMedia } from '@/lib/motion';

type Style = 'good' | 'over';
type Point = [number, number];
type Pose = readonly number[];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => 1 - (1 - clamp(v)) ** 3;
const points = (ps: Point[]) =>
	ps.map(p => p.map(v => v.toFixed(1)).join()).join(' ');

/** The pose at `phase` of the stride (0 is the landing), blended between tracked positions. */
function poseAt(style: Style, phase: number): Pose {
	const frames: readonly Pose[] = POSES[style];
	const f = (((phase % 1) + 1) % 1) * frames.length;
	const i = Math.floor(f) % frames.length;
	const t = f - Math.floor(f);
	const next = frames[(i + 1) % frames.length];
	return frames[i].map((v, k) => v * (1 - t) + next[k] * t);
}

/** Where a pose's joints land in the drawing; the hip stays at x and `s` is px per 1% of leg. */
function place(style: Style, phase: number, x: number, y: number, s: number) {
	const near = poseAt(style, phase);
	const hipY = y + near[0] * s;
	const at = (p: Pose, k: number): Point => [x + p[k] * s, hipY + p[k + 1] * s];
	const hip: Point = [x, hipY];
	const shoulder = at(near, 1);
	const leg = (k: number) => ({
		limb: [hip, at(near, k), at(near, k + 2)],
		foot: [at(near, k + 2), at(near, k + 4), at(near, k + 6), at(near, k + 2)],
	});
	// The far arm is hidden in the video: it copies the near one, half a stride later.
	const far = poseAt(style, phase + 0.5);
	const arm = (p: Pose) => [shoulder, at(p, 5), at(p, 7)];
	return {
		hip,
		shoulder,
		head: [x + (near[3] - 9) * s, hipY + (near[4] - 4) * s] as Point,
		ankle: at(near, 11),
		nearLeg: leg(9),
		farLeg: leg(17),
		nearArm: arm(near),
		farArm: arm(far),
	};
}
type Placed = ReturnType<typeof place>;

function Leg({ leg, s }: { leg: Placed['nearLeg']; s: number }) {
	return (
		<>
			<polyline points={points(leg.limb as Point[])} strokeWidth={5.4 * s} />
			<polyline points={points(leg.foot as Point[])} strokeWidth={4 * s} />
		</>
	);
}

const FarSide = ({ p, s }: { p: Placed; s: number }) => (
	<g className="far">
		<polyline points={points(p.farArm)} strokeWidth={4.4 * s} />
		<Leg leg={p.farLeg} s={s} />
	</g>
);

const NearSide = ({ p, s }: { p: Placed; s: number }) => (
	<g className="near">
		<polyline points={points([p.hip, p.shoulder])} strokeWidth={6.4 * s} />
		<polyline points={points([p.shoulder, p.head])} strokeWidth={4 * s} />
		<circle cx={p.head[0]} cy={p.head[1]} r={12 * s} />
		<Leg leg={p.nearLeg} s={s} />
		<polyline points={points(p.nearArm)} strokeWidth={4.4 * s} />
	</g>
);

/** The treadmill: a line for the belt, and marks under it that move with the runner. */
function Belt({ x, w, y, t }: { x: number; w: number; y: number; t: number }) {
	return (
		<g className="belt">
			<path d={`M${x - w} ${y}h${w * 2}`} />
			{[0, 1, 2, 3].map(i => {
				const u = x + w - (((i * w) / 2 + t * 60) % (w * 2));
				return (
					<path
						key={i}
						className="mark"
						d={`M${u.toFixed(1)} ${y + 6}H${Math.max(x - w, u - 7).toFixed(1)}`}
					/>
				);
			})}
		</g>
	);
}

/** The hip line drops to the belt, then an arrow runs from it to the ankle. */
function Measure({ p, y, t }: { p: Placed; y: number; t: number }) {
	if (t <= 0) return null;
	const [x, top] = p.hip;
	const end = x + (p.ankle[0] - x) * ease((t - 0.35) / 0.45);
	return (
		<g className="measure">
			<path
				className="plumb"
				d={`M${x} ${top.toFixed(1)}V${(top + (y - top) * ease(t / 0.35)).toFixed(1)}`}
			/>
			{t > 0.35 && (
				<>
					<path d={`M${x} ${p.ankle[1].toFixed(1)}H${end.toFixed(1)}`} />
					<circle cx={end.toFixed(1)} cy={p.ankle[1].toFixed(1)} r="5" />
				</>
			)}
		</g>
	);
}

/** Seconds since `playing` turned true; stops at `end`. */
function useClock(playing: boolean, end = Infinity) {
	const [t, setT] = useState(0);
	useEffect(() => {
		if (!playing) return;
		let id = 0;
		let start: number | undefined;
		const tick = (now: number) => {
			start ??= now;
			const s = Math.min(end, (now - start) / 1000);
			setT(s);
			if (s < end) id = requestAnimationFrame(tick);
		};
		id = requestAnimationFrame(tick);
		// A figure caught part way through prints finished.
		const finish = () => {
			if (end === Infinity) return;
			cancelAnimationFrame(id);
			setT(end);
		};
		window.addEventListener('beforeprint', finish);
		return () => {
			cancelAnimationFrame(id);
			window.removeEventListener('beforeprint', finish);
			setT(0);
		};
	}, [playing, end]);
	return t;
}

/** Whether the reader asked for less motion; true until script knows. */
const useStill = () =>
	useSyncExternalStore(
		fn => watchMedia([REDUCED_MOTION], fn),
		prefersReducedMotion,
		() => true
	);

const never = () => () => {};
/** False in the served page, true once script runs. */
const useReady = () =>
	useSyncExternalStore(
		never,
		() => true,
		() => false
	);

/** True while the element is on screen. */
function useOnScreen<T extends Element>() {
	const ref = useRef<T>(null);
	const [on, setOn] = useState(false);
	useEffect(() => {
		if (!ref.current || !('IntersectionObserver' in window)) return;
		const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
			threshold: 0.25,
		});
		io.observe(ref.current);
		return () => io.disconnect();
	}, []);
	return { ref, on };
}

const LANDS = 1.1;
const OVER_AT = 1.9;
const HOME_END = 3.4;

/** Home page: the same runner's two landings, lined up at the hip. */
export function LandingsFigure() {
	const { ref, anim } = usePlayOnce<SVGSVGElement>();
	const clock = useClock(anim === 'playing', HOME_END);
	const t = anim ? clock : HOME_END;
	const s = 0.58;
	const good = place('good', Math.min(0, (t - LANDS) / 1.1), 88, 66, s);
	const over = place('over', 0, 88, 66, s);
	const shown = [ease((t - 1.4) / 0.4), ease((t - 2.5) / 0.4)];
	return (
		<svg
			ref={ref}
			className="xf run"
			data-anim={anim}
			viewBox="0 0 320 152"
			role="img"
			aria-labelledby="landingst"
		>
			<title id="landingst">{home.title}</title>
			<Belt x={88} w={84} y={132} t={Math.min(t, LANDS)} />
			<g className="is-over" opacity={ease((t - OVER_AT) / 0.5) * 0.5}>
				<FarSide p={over} s={s} />
			</g>
			<FarSide p={good} s={s} />
			<NearSide p={good} s={s} />
			<g className="is-over" opacity={ease((t - OVER_AT) / 0.5)}>
				<g className="near">
					<Leg leg={over.nearLeg} s={s} />
				</g>
			</g>
			<g className="measure">
				{t > LANDS && (
					<path
						className="plumb"
						d={`M88 ${good.hip[1].toFixed(1)}V${(good.hip[1] + (132 - good.hip[1]) * ease((t - LANDS) / 0.35)).toFixed(1)}`}
					/>
				)}
				<circle
					cx={good.ankle[0].toFixed(1)}
					cy={good.ankle[1].toFixed(1)}
					r={(4.4 * ease((t - 1.35) / 0.2)).toFixed(2)}
				/>
			</g>
			<g className="measure is-over">
				<circle
					cx={over.ankle[0].toFixed(1)}
					cy={over.ankle[1].toFixed(1)}
					r={(4.8 * ease((t - 2.2) / 0.3)).toFixed(2)}
				/>
			</g>
			{(['good', 'over'] as const).map((k, i) => (
				<g key={k} className={`is-${k}`} opacity={shown[i]}>
					<text x="196" y={30 + i * 74} className="pct">
						{REACH[k]}%
					</text>
					<text x="196" y={47 + i * 74}>
						{home.unit}
					</text>
					<text x="196" y={63 + i * 74} fontWeight="600" className="verdict">
						{home.verdicts[i]}
					</text>
				</g>
			))}
		</svg>
	);
}

const SCALE = 0.95;

/** One runner in a write-up figure. `measure` is seconds since the hip line started to drop. */
function Runner({
	style,
	phase,
	belt,
	measure,
}: {
	style: Style;
	phase: number;
	belt: number;
	measure: number;
}) {
	const p = place(style, phase, 120, 108, SCALE);
	return (
		<svg viewBox="0 0 240 228" aria-hidden="true">
			<Belt x={120} w={104} y={215} t={belt} />
			<FarSide p={p} s={SCALE} />
			<NearSide p={p} s={SCALE} />
			<Measure p={p} y={215} t={measure} />
		</svg>
	);
}

const SPOT: { style: Style; seconds: number }[] = [
	{ style: 'over', seconds: 1.05 },
	{ style: 'good', seconds: 1.3 },
];

/** Write-up, Problem: the visitor picks a runner, then the hip lines show the answer. */
export function SpotFigure() {
	const { ref, on } = useOnScreen<HTMLElement>();
	const [pick, setPick] = useState<number>();
	const still = useStill();
	const picked = pick !== undefined;
	const run = useClock(on && !still && !picked);
	const reveal = useClock(picked && !still, 1);
	return (
		<figure ref={ref} className="xf run">
			<p>
				<strong>{spot.question}</strong>
			</p>
			<div className="run-pair">
				{SPOT.map(({ style, seconds }, i) => (
					<div key={style} className={`is-${style}`}>
						<Runner
							style={style}
							phase={picked ? 0 : run / seconds}
							belt={picked ? 0 : run}
							measure={picked ? (still ? 1 : reveal) : 0}
						/>
						<button
							type="button"
							className="run-pick"
							aria-pressed={pick === i}
							onClick={() => setPick(i)}
						>
							{spot.picks[i]}
						</button>
					</div>
				))}
			</div>
			<p className="run-out" aria-live="polite" aria-atomic="true">
				{picked && (
					<>
						<strong>{pick === 0 ? spot.right : spot.wrong}</strong>{' '}
						{spot.finding}
					</>
				)}
			</p>
			<noscript>
				<p>
					{spot.answer} {spot.finding}
				</p>
			</noscript>
			<figcaption>
				<span>{spot.caption}</span>
				{picked && (
					<button
						type="button"
						className="xf-replay is-kept"
						onClick={() => setPick(undefined)}
					>
						Try again
					</button>
				)}
			</figcaption>
		</figure>
	);
}

const STYLES: Style[] = ['good', 'over'];
const STEPS = 100;

/** Write-up, Approach: a slider moves both runners through one stride. */
export function StrideFigure() {
	const [step, setStep] = useState(0);
	const phase = step / STEPS;
	const landing = step === 0 || step === STEPS;
	const read = STYLES.map(style => {
		const reach = landing ? REACH[style] : Math.round(poseAt(style, phase)[11]);
		return {
			value: `${Math.abs(reach)}%`,
			where: landing
				? stride.landing
				: reach < 0
					? stride.behind
					: stride.ahead,
		};
	});
	return (
		<figure className="xf run">
			<div className="run-pair">
				{STYLES.map((style, i) => (
					<div key={style} className={`is-${style}`}>
						<p>
							<strong>{stride.names[i]}</strong>
						</p>
						<Runner style={style} phase={phase} belt={phase * 3} measure={9} />
						<p className="run-num">
							<b>{read[i].value}</b>
							<span>{read[i].where}</span>
						</p>
					</div>
				))}
			</div>
			<input
				type="range"
				className="run-slider"
				min={0}
				max={STEPS}
				value={step}
				aria-label={stride.slider}
				aria-valuetext={STYLES.map(
					(_, i) => `${stride.names[i]}: ${read[i].value} ${read[i].where}`
				).join('. ')}
				onChange={e => setStep(Number(e.target.value))}
			/>
			<figcaption>
				<span>{stride.caption}</span>
			</figcaption>
		</figure>
	);
}

/** Write-up, Result: a real clip with the tracking drawn on it, looping while on screen. */
export function LoopFigure() {
	const { ref, on } = useOnScreen<HTMLElement>();
	const video = useRef<HTMLVideoElement>(null);
	const ready = useReady();
	const still = useStill();
	const [choice, setChoice] = useState<boolean>();
	const paused = choice ?? still;
	useEffect(() => {
		const v = video.current;
		if (!v || !ready) return;
		if (on && !paused) v.play().catch(() => setChoice(true));
		else v.pause();
	}, [on, paused, ready]);
	return (
		<figure ref={ref} className="xf run">
			{/* The browser's own controls are there until script takes over. */}
			<video
				ref={video}
				src={loop.src}
				poster={loop.poster}
				width={720}
				height={624}
				muted
				loop
				playsInline
				preload="none"
				controls={!ready}
				aria-label={loop.alt}
			/>
			<figcaption>
				<span>{loop.caption}</span>
				{ready && (
					<button
						type="button"
						className="xf-replay is-kept"
						onClick={() => setChoice(!paused)}
					>
						{paused ? 'Play' : 'Pause'}
						<span className="vh"> the clip</span>
					</button>
				)}
			</figcaption>
		</figure>
	);
}
