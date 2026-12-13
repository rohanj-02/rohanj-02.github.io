import { useEffect, useRef } from 'react';
import { TOPO_BLOB, TOPO_INNER, TOPO_VIEWBOX } from './art';
import { REDUCED_MOTION, prefersReducedMotion, watchMedia } from '@/lib/motion';

/*
 * Points of light that walk along the hero's contour lines, like survey markers being carried
 * across the map. They use the same polylines as the SVG behind them (art.ts), mapped onto that
 * SVG's box on screen, so every point sits exactly on a drawn line. They fade out with distance
 * from the portrait, as the rings do. A pointer nearby lifts their brightness and pace a little.
 *
 * One canvas, created only when motion is allowed. It runs on requestAnimationFrame, stops when
 * the hero is off screen or the tab is hidden, and is never in the accessibility tree.
 */

const VB_W = Number(TOPO_VIEWBOX.split(' ')[2]);
const BLOB_CX = TOPO_BLOB.x + TOPO_BLOB.w / 2;
const BLOB_CY = TOPO_BLOB.y + TOPO_BLOB.h / 2;
/** Fade with distance from the blob's centre, in portrait widths (matches the SVG's mask). */
const fade = (x: number, y: number) => {
	const d = Math.hypot(x - BLOB_CX, y - BLOB_CY) / TOPO_BLOB.w;
	return Math.max(0, Math.min(1, (3.2 - d) / 1.6));
};

type Line = {
	level: number; // which contour (one SVG path); a path can hold several runs
	x: Float32Array;
	y: Float32Array;
	cum: Float32Array;
	len: number;
};

let LINES: Line[] | null = null;
function lines(): Line[] {
	if (LINES) return LINES;
	const out: Line[] = [];
	let level = 0;
	for (const m of TOPO_INNER.matchAll(/d="([^"]+)"/g)) {
		for (const run of m[1].split('M')) {
			const pairs = run.trim().split(/\s+/).filter(Boolean);
			const n = pairs.length;
			if (n < 2) continue;
			const x = new Float32Array(n);
			const y = new Float32Array(n);
			const cum = new Float32Array(n);
			for (let i = 0; i < n; i++) {
				const [a, b] = pairs[i].split(',');
				x[i] = +a;
				y[i] = +b;
				if (i)
					cum[i] = cum[i - 1] + Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]);
			}
			if (cum[n - 1] > 40) out.push({ level, x, y, cum, len: cum[n - 1] });
		}
		level++;
	}
	LINES = out;
	return out;
}

/** The stretch of a line that is visible on screen, in viewBox units along the line. */
type Span = { line: number; lo: number; hi: number };

type P = {
	span: number;
	line: number;
	s: number; // distance along the line, viewBox units
	v: number; // signed speed, units per second
	trail: number;
	size: number;
	alpha: number;
	warm: boolean;
	life: number; // 0..1 fade-in after spawning
	boost: number; // 0..1 pointer proximity, smoothed
	hx: number;
	hy: number;
};

/** Index of the segment that contains distance s. */
function seg(l: Line, s: number) {
	let lo = 0;
	let hi = l.cum.length - 1;
	while (hi - lo > 1) {
		const mid = (lo + hi) >> 1;
		if (l.cum[mid] <= s) lo = mid;
		else hi = mid;
	}
	return lo;
}

function pointAt(l: Line, s: number, i = seg(l, s)): [number, number] {
	const d = l.cum[i + 1] - l.cum[i] || 1;
	const t = (s - l.cum[i]) / d;
	return [
		l.x[i] + (l.x[i + 1] - l.x[i]) * t,
		l.y[i] + (l.y[i + 1] - l.y[i]) * t,
	];
}

/** Adds the sub-polyline between distances a and b (a < b) to the current path. */
function tracePart(
	ctx: CanvasRenderingContext2D,
	l: Line,
	a: number,
	b: number
) {
	const ia = seg(l, a);
	const ib = seg(l, b);
	const [ax, ay] = pointAt(l, a, ia);
	ctx.moveTo(ax, ay);
	for (let i = ia + 1; i <= ib; i++) ctx.lineTo(l.x[i], l.y[i]);
	const [bx, by] = pointAt(l, b, ib);
	ctx.lineTo(bx, by);
}

export default function ContourField() {
	const hostRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const host = hostRef.current;
		const hero = host?.parentElement;
		if (!host || !hero) return;

		let teardown: (() => void) | null = null;

		const setup = () => {
			const L = lines();
			const canvas = document.createElement('canvas');
			const ctx = canvas.getContext('2d');
			if (!ctx || !L.length) return null;
			host.appendChild(canvas);

			const css = getComputedStyle(hero);
			const cool = css.getPropertyValue('--on2').trim() || '#b9c1ce';
			const warm =
				css.getPropertyValue('--metal-text').trim() ||
				css.getPropertyValue('--metal').trim() ||
				'#ff7385';

			// Spans are recomputed on resize. Every visible line gets points: the first pass hands them
			// out one per line, and respawns pick a line by the square root of its visible length, so
			// long lines get more without starving the short ones.
			let spans: Span[] = [];
			let weights: number[] = [];
			let total = 0;
			let next = 0;
			const pickSpan = () => {
				if (next < spans.length) return next++;
				let r = Math.random() * total;
				for (let i = 0; i < spans.length; i++) {
					r -= weights[i];
					if (r <= 0) return i;
				}
				return spans.length - 1;
			};
			const spawn = (p?: P): P => {
				const q: P = p ?? ({} as P);
				q.span = pickSpan();
				const sp = spans[q.span];
				q.line = sp.line;
				const room = sp.hi - sp.lo;
				q.s = sp.lo + room * (0.1 + Math.random() * 0.8);
				[q.hx, q.hy] = pointAt(L[sp.line], q.s);
				// Neighbouring lines flow in opposite directions; every point on a line goes the same way.
				q.v = (L[sp.line].level % 2 ? -1 : 1) * (14 + Math.random() * 26);
				q.trail = 26 + Math.random() * 46;
				q.size = 1.1 + Math.random() * 0.9;
				q.alpha = 0.45 + Math.random() * 0.4;
				q.warm = Math.random() < 0.16;
				q.life = 0;
				q.boost = 0;
				return q;
			};

			let spansKey = '';
			let W = 0;
			let H = 0;
			let dpr = 1;
			let scale = 1;
			let ox = 0;
			let oy = 0;
			const ps: P[] = [];
			const coarse = window.matchMedia('(pointer: coarse)').matches;

			const resize = () => {
				const r = hero.getBoundingClientRect();
				W = Math.max(1, Math.round(r.width));
				H = Math.max(1, Math.round(r.height));
				dpr = Math.min(window.devicePixelRatio || 1, 2);
				canvas.width = Math.round(W * dpr);
				canvas.height = Math.round(H * dpr);
				// Map viewBox units onto the contour SVG's box, wherever the layout has put it.
				const hr = hero.getBoundingClientRect();
				const tr = hero.querySelector('.topo')?.getBoundingClientRect();
				if (tr && tr.width) {
					scale = tr.width / VB_W;
					ox = tr.left - hr.left;
					oy = tr.top - hr.top;
				}
				// Points only go where you can see them: near enough to the portrait for the rings to
				// show, clear of the text (on wide screens, right of the greeting and above the
				// record below it; on narrow ones, above everything) and not behind the portrait. A
				// line can break into several runs.
				const wide = W > 860;
				const cr = hero.querySelector('.hcopy')?.getBoundingClientRect();
				const textRight = wide && cr ? cr.right - hr.left + 12 : -1;
				const rr = hero.querySelector('.proof')?.getBoundingClientRect();
				const textBottom = wide && rr ? rr.top - hr.top - 12 : H;
				const hl = hero.querySelector('.hello')?.getBoundingClientRect();
				const textTop = hl ? hl.top - hr.top - 12 : H * 0.2;
				// On narrow screens the round photo sits beside the greeting; points may also circle it.
				const av = wide
					? null
					: hero.querySelector('.av')?.getBoundingClientRect();
				const avLeft = av && av.width ? av.left - hr.left - 10 : 1e9;
				const avBottom = av && av.width ? av.bottom - hr.top + 30 : -1;
				const pr = hero.querySelector('.portrait')?.getBoundingClientRect();
				const pad = 14;
				const px0 = pr && pr.width ? pr.left - hr.left - pad : 1e9;
				const px1 = pr && pr.width ? pr.right - hr.left + pad : -1e9;
				const py0 = pr && pr.height ? pr.top - hr.top - pad : 1e9;
				const py1 = pr && pr.height ? pr.bottom - hr.top + pad : -1e9;
				const seen = (x: number, y: number) => {
					const sx = ox + x * scale;
					const sy = oy + y * scale;
					if (sx < 0 || sx > W || sy < 0 || sy > H) return false;
					if (sx > px0 && sx < px1 && sy > py0 && sy < py1) return false;
					if (fade(x, y) < 0.35) return false;
					if (wide) return sx > textRight && sy < textBottom;
					return sy < textTop || (sx > avLeft && sy < avBottom);
				};
				const found: Span[] = [];
				L.forEach((l, line) => {
					let lo = -1;
					const close = (hi: number) => {
						if (lo >= 0 && hi - lo > 70) found.push({ line, lo, hi });
						lo = -1;
					};
					for (let i = 0; i < l.cum.length; i++) {
						if (seen(l.x[i], l.y[i])) {
							if (lo < 0) lo = l.cum[i];
						} else close(l.cum[i - 1] ?? 0);
					}
					close(l.len);
				});
				const key = found.map(f => `${f.line}:${f.lo | 0}:${f.hi | 0}`).join();
				const changed = key !== spansKey;
				if (changed) {
					spansKey = key;
					spans = found.length
						? found
						: L.map((l, line) => ({ line, lo: 0, hi: l.len }));
					weights = spans.map(f => Math.sqrt(f.hi - f.lo));
					total = weights.reduce((a, b) => a + b, 0);
					next = 0;
				}
				// Fewer points on phones and small screens; the count never grows past 72.
				const cap = coarse || !wide ? 30 : 72;
				const want = Math.min(cap, Math.max(20, Math.round((W * H) / 13000)));
				if (changed) for (const p of ps) spawn(p);
				while (ps.length < want) ps.push(spawn());
				ps.length = want;
			};

			let px = -1e4;
			let py = -1e4;
			const onMove = (e: PointerEvent) => {
				if (e.pointerType === 'touch') return;
				const r = hero.getBoundingClientRect();
				px = (e.clientX - r.left - ox) / scale;
				py = (e.clientY - r.top - oy) / scale;
			};
			const onLeave = () => {
				px = py = -1e4;
			};

			const step = (dt: number) => {
				const reach = 150 / scale; // pointer radius: 150 CSS px
				for (const p of ps) {
					const l = L[p.line];
					const d = Math.hypot(p.hx - px, p.hy - py);
					const near = d < reach ? 1 - d / reach : 0;
					p.boost += (near * near - p.boost) * Math.min(1, dt * 6);
					p.s += p.v * dt * (1 + p.boost * 1.6);
					p.life = Math.min(1, p.life + dt * 1.2);
					const sp = spans[p.span];
					if (p.s < sp.lo || p.s > sp.hi || p.s > l.len) spawn(p);
				}
			};

			const draw = () => {
				ctx.setTransform(1, 0, 0, 1, 0, 0);
				ctx.clearRect(0, 0, canvas.width, canvas.height);
				ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
				ctx.lineCap = 'round';
				ctx.lineJoin = 'round';
				const px1 = 1 / scale;
				for (const p of ps) {
					const l = L[p.line];
					const dir = Math.sign(p.v);
					// Fade in after spawning and out near either end of the line.
					const sp = spans[p.span];
					const edge = Math.min(1, Math.min(p.s - sp.lo, sp.hi - p.s) / 60);
					const a =
						p.alpha * p.life * edge * fade(p.hx, p.hy) * (1 + p.boost * 0.6);
					if (a <= 0.01) continue;
					ctx.strokeStyle = ctx.fillStyle = p.warm ? warm : cool;
					ctx.lineWidth = (1.2 + p.boost * 0.6) * px1;
					// A tapering trail in three steps, faint to bright.
					const tail = p.trail * (1 + p.boost * 0.8);
					for (let k = 0; k < 3; k++) {
						const s0 = p.s - dir * tail * (1 - k / 3);
						const s1 = p.s - dir * tail * (1 - (k + 1) / 3);
						const lo = Math.max(0, Math.min(s0, s1));
						const hi = Math.min(l.len, Math.max(s0, s1));
						if (hi - lo < 0.5) continue;
						ctx.globalAlpha = Math.min(1, a * (0.12 + k * 0.22));
						ctx.beginPath();
						tracePart(ctx, l, lo, hi);
						ctx.stroke();
					}
					const [hx, hy] = pointAt(l, p.s);
					p.hx = hx;
					p.hy = hy;
					ctx.globalAlpha = Math.min(1, a);
					ctx.beginPath();
					ctx.arc(hx, hy, (p.size + p.boost) * px1, 0, Math.PI * 2);
					ctx.fill();
				}
				ctx.globalAlpha = 1;
			};

			let raf = 0;
			let last = 0;
			let inView = true;
			let shown = false;
			const frame = (t: number) => {
				const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
				last = t;
				step(dt);
				draw();
				if (!shown) {
					shown = true;
					canvas.classList.add('on');
				}
				raf = requestAnimationFrame(frame);
			};
			const start = () => {
				if (raf || !inView || document.hidden) return;
				last = performance.now();
				raf = requestAnimationFrame(frame);
			};
			const stop = () => {
				cancelAnimationFrame(raf);
				raf = 0;
			};

			resize();
			for (const p of ps) {
				[p.hx, p.hy] = pointAt(L[p.line], p.s);
				p.life = Math.random(); // the first frame shouldn't look like a spawn wave
			}

			const ro = new ResizeObserver(() => resize());
			ro.observe(hero);
			const io = new IntersectionObserver(([e]) => {
				inView = e.isIntersecting;
				if (inView) start();
				else stop();
			});
			io.observe(hero);
			const onVis = () => (document.hidden ? stop() : start());
			document.addEventListener('visibilitychange', onVis);
			hero.addEventListener('pointermove', onMove, { passive: true });
			hero.addEventListener('pointerleave', onLeave, { passive: true });
			start();

			return () => {
				stop();
				ro.disconnect();
				io.disconnect();
				document.removeEventListener('visibilitychange', onVis);
				hero.removeEventListener('pointermove', onMove);
				hero.removeEventListener('pointerleave', onLeave);
				canvas.remove();
			};
		};

		const sync = () => {
			if (prefersReducedMotion()) {
				teardown?.();
				teardown = null;
			} else if (!teardown) {
				teardown = setup();
			}
		};
		sync();
		const unwatch = watchMedia([REDUCED_MOTION], sync);
		return () => {
			unwatch();
			teardown?.();
		};
	}, []);

	return <div className="field" aria-hidden="true" ref={hostRef} />;
}
