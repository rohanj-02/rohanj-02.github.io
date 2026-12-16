import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { FINE_POINTER, watchMedia } from '@/lib/motion';
import { useMotionPreference } from './MotionPreference';

/*
 * The construction crew: small workers in crimson hard hats who kneel on parts of the page and
 * hammer at them, each with a tagline. They live in one overlay layer over the whole site, not
 * in the page content, and are anchored to elements found by selector (SPOTS below), so the
 * content stays as it is. Any "TODO" placeholder on a preview build gets a worker too.
 *
 * Between bouts of hammering most of them get up, wander a few steps along their edge and start
 * again there, sometimes facing the other way (the one on the portrait stays put).
 *
 * Get the pointer right up to a worker and he startles (a jump, his hat pops, "!?"), looks at
 * you, then runs off the nearest edge of the screen. Move away and he walks back and gets on
 * with it. On touch, a tap near him does the same, and
 * he comes back by himself. With reduced motion they hold still and never run.
 */

type Spot = {
	page: RegExp;
	sel: string;
	/** Which match to use (default: the first). */
	nth?: number;
	/** Kneel on the element's top edge or on its bottom rule. */
	at: 'top' | 'bottom';
	/** Where along the edge, 0 (left) to 1 (right). */
	x: number;
	/** Measure the text inside the element rather than its box (for headings). */
	text?: boolean;
	tag: string;
	/** Optional vertical nudge in px (positive moves the worker down). */
	dy?: number;
	/** Overrides for phones (600px and under), where the layout stacks. */
	narrow?: { x?: number; dy?: number };
	/** Only place him if this element inside the target is visible. */
	need?: string;
	/** How he works: kneeling at the edge, sitting beside it, or standing, nailing up his sign. */
	pose?: Pose;
	/** Which way he faces while he works. */
	dir?: Dir;
	/** Stays on his spot instead of wandering along the edge between bouts of hammering. */
	stay?: boolean;
};
type Pose = 'kneel' | 'sit' | 'stand';
type Dir = 'left' | 'right';

const OOPS = [
	"Oops, you weren't supposed to see this",
	'Sorry, not finished yet',
	'Nothing to see here (yet)',
];

const SPOTS: Spot[] = [
	// Home: five in all. The portrait and the top of the project list always; the rest further down.
	{
		page: /^\/$/,
		sel: '.hero .pframe',
		stay: true,
		pose: 'sit',
		dir: 'right',
		need: 'img',
		at: 'top',
		x: 0.44,
		dy: 8,
		tag: 'Work in progress',
	},
	{
		// Phones: the round photo beside the name stands in for the portrait.
		page: /^\/$/,
		sel: '.hero img.av',
		stay: true,
		pose: 'sit',
		dir: 'right',
		at: 'top',
		x: 0.5,
		dy: 6,
		tag: 'Work in progress',
	},
	{
		page: /^\/$/,
		sel: '#work ol.ledger',
		pose: 'stand',
		dir: 'right',
		at: 'top',
		x: 0.36,
		dy: 10,
		narrow: { x: 0.95, dy: 30 },
		tag: 'Working on it',
	},
	{
		page: /^\/$/,
		sel: '#work ol.ledger > li:not([hidden]) figure.art',
		pose: 'kneel',
		dir: 'left',
		nth: 1,
		at: 'top',
		x: 0.82,
		dy: 34, // down on the diagram, clear of the sentence above it
		tag: 'Improvements are coming',
	},
	{
		page: /^\/$/,
		sel: '#experience ol.ledger > li',
		pose: 'sit',
		dir: 'left',
		nth: 2,
		at: 'top',
		x: 0.97,
		dy: 18,
		tag: 'Under maintenance',
	},
	{
		page: /^\/$/,
		sel: '.contact .row',
		pose: 'stand',
		dir: 'left',
		at: 'top',
		x: 0.5,
		dy: 10,
		narrow: { x: 0.98, dy: 4 }, // phones: at the end of the row, clear of the address
		tag: 'Hammering out the details',
	},
	// Projects archive: on the cards, not the headings.
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid > li',
		nth: 1,
		pose: 'kneel',
		dir: 'right',
		at: 'top',
		x: 0.85,
		dy: 4,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid > li',
		nth: 4,
		pose: 'stand',
		dir: 'left',
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid.is-compact > li',
		nth: 2,
		pose: 'sit',
		dir: 'right',
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid.is-compact > li',
		nth: 6,
		pose: 'kneel',
		dir: 'left',
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Under maintenance',
	},
	// Case studies: on the body, never on the sticky contents bar or the headings.
	{
		page: /^\/projects\/.+/,
		sel: '.case-meta',
		pose: 'stand',
		dir: 'left',
		at: 'top',
		x: 0.97,
		dy: 4,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-sections > section',
		pose: 'kneel',
		dir: 'right',
		nth: 1,
		at: 'top',
		x: 0.97,
		dy: 26,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-media',
		pose: 'sit',
		dir: 'right',
		at: 'top',
		x: 0.92,
		tag: 'Still decorating',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-related-grid > li',
		pose: 'kneel',
		dir: 'left',
		at: 'top',
		x: 0.9,
		tag: 'Improvements are coming',
	},
];

const MAX_CREW = 5; // per page, TODO placeholders included: more than this and the page drags
const PX_PER_WORKER = 1000; // one worker per this much page height, so short pages get fewer
const MIN_GAP = 520; // px between workers vertically, so you rarely see more than two at once
const MAX_OOPS = 2;
const FIG = 64; // worker box, px
const NEAR = 69; // pointer distance from his middle that scares him off: close, not across the room
const CLEAR = 200; // how far the pointer must be before he comes back
const SPOOK_MS = 620; // the double take before he runs
const WANDER = 110; // how far either side of his spot he may wander, px
const STROLL = 38; // walking speed between jobs, px per second: an amble

type Placed = {
	key: string;
	x: number; // feet, relative to the site root
	y: number;
	tag: string;
	dark: boolean;
	pose: Pose;
	dir: Dir;
	/** Which side of him the sign sits: behind him while he kneels or sits, in front while he
	 * stands and nails it up. */
	tagSide: Dir;
	delay: number;
	stay: boolean;
	/** How far left (negative) and right he can wander and still be on his edge. */
	lo: number;
	hi: number;
};

/** An element's box in document coordinates, from layout offsets: transforms (the rise-in
 * reveals) and scrolling don't move it, so the workers stay put. */
function pageBox(el: HTMLElement) {
	let x = 0;
	let y = 0;
	let e: HTMLElement | null = el;
	while (e) {
		x += e.offsetLeft;
		y += e.offsetTop;
		e = e.offsetParent as HTMLElement | null;
	}
	return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

function place(path: string, root: HTMLElement): Placed[] {
	const base = pageBox(root);
	const out: Placed[] = [];
	const add = (key: string, el: HTMLElement, s: Omit<Spot, 'page' | 'sel'>) => {
		if (!el.offsetParent || !el.offsetWidth) return; // hidden (filtered out, display: none)
		if (getComputedStyle(el).visibility === 'hidden') return;
		if (s.need) {
			const n = el.querySelector(s.need);
			if (!n || getComputedStyle(n).visibility === 'hidden') return;
		}
		if (window.innerWidth <= 600 && s.narrow) s = { ...s, ...s.narrow };
		const b = pageBox(el);
		let left = b.x;
		let width = b.w;
		let top = b.y;
		if (s.text) {
			// Measure the words, not the box: offsets from the element's own rect, so any
			// transform on it cancels out.
			const range = document.createRange();
			range.selectNodeContents(el);
			const rects = Array.from(range.getClientRects()).filter(q => q.width > 0);
			const r = el.getBoundingClientRect();
			if (rects.length) {
				left = b.x + rects[0].left - r.left;
				top = b.y + rects[0].top - r.top;
				width = rects[rects.length - 1].right - rects[0].left;
			}
		}
		const edge = s.at === 'top' ? top + 4 : b.y + b.h - 3;
		let x = left + width * s.x - base.x;
		x = Math.max(8 + FIG / 2, Math.min(base.w - 8 - FIG / 2, x));
		const pose = s.pose ?? 'kneel';
		let dir: Dir = s.dir ?? 'right';
		const other = (d: Dir): Dir => (d === 'left' ? 'right' : 'left');
		let tagSide = pose === 'stand' ? dir : other(dir);
		// Turn him round if his sign would run off the edge of the page.
		if (
			(tagSide === 'left' && x < 220) ||
			(tagSide === 'right' && x > base.w - 220)
		) {
			dir = other(dir);
			tagSide = other(tagSide);
		}
		out.push({
			key,
			x,
			y: edge - base.y + (s.dy ?? 0),
			tag: s.tag,
			dark: !!el.closest('.dark'),
			pose,
			dir,
			tagSide,
			delay: -((key.length * 173 + x) % 1100),
			stay: !!s.stay,
			lo: Math.min(
				0,
				Math.max(
					-WANDER,
					Math.max(left - base.x + FIG / 2 + 6, 8 + FIG / 2) - x
				)
			),
			hi: Math.max(
				0,
				Math.min(
					WANDER,
					Math.min(left + width - base.x - FIG / 2 - 6, base.w - 8 - FIG / 2) -
						x
				)
			),
		});
		// He carries his sign as he wanders: keep it on the page. (Its width is estimated from
		// the text, so nothing has to be measured.)
		const me = out[out.length - 1];
		const signW = s.tag.length * (window.innerWidth <= 600 ? 6.8 : 7.8) + 18;
		if (tagSide === 'left') me.lo = Math.max(me.lo, 62 + signW - x);
		else me.hi = Math.min(me.hi, base.w - 62 - signW - x);
		me.lo = Math.min(0, me.lo);
		me.hi = Math.max(0, me.hi);
	};
	const oops: Placed[] = [];
	Array.from(root.querySelectorAll<HTMLElement>('[data-placeholder]'))
		.slice(0, MAX_OOPS)
		.forEach((el, i) => {
			const before = out.length;
			add(`p${i}`, el, { at: 'top', x: 1, tag: OOPS[i % OOPS.length] });
			if (out.length > before) oops.push(out.pop()!);
		});
	SPOTS.forEach((s, i) => {
		if (!s.page.test(path)) return;
		const all = Array.from(root.querySelectorAll<HTMLElement>(s.sel));
		const n = s.nth ?? 0;
		const el = all[n < 0 ? all.length + n : n];
		if (el) add(`s${i}`, el, s);
	});
	// How many this page gets depends on its length, then they're picked in order (the first
	// spot, any TODOs, the rest), skipping any too close to one already picked.
	const cap = Math.max(
		2,
		Math.min(MAX_CREW, Math.floor(base.h / PX_PER_WORKER))
	);
	const picked: Placed[] = [];
	for (const w of [...out.slice(0, 1), ...oops, ...out.slice(1)]) {
		if (picked.length >= cap) break;
		if (picked.some(q => Math.abs(q.y - w.y) < MIN_GAP)) continue;
		picked.push(w);
	}
	return picked;
}

type Mode = 'work' | 'spook' | 'flee' | 'away' | 'back' | 'stroll';
type Run = {
	mode: Mode;
	timer: number;
	/** The spot he's working at now, as an offset from his home spot. */
	spot: number;
	/** When he next downs tools and wanders, ms on the performance clock. */
	next: number;
	// Where he is along his run, so nothing has to measure the page mid-move.
	from: number;
	to: number;
	t0: number;
	ms: number;
};

export default function ConstructionCrew() {
	const { asPath } = useRouter();
	const path = asPath.split(/[?#]/)[0];
	const layer = useRef<HTMLDivElement>(null);
	const [crew, setCrew] = useState<Placed[]>([]);
	const movers = useRef(new Map<string, HTMLDivElement>());

	// Find the spots, and keep them in place as the layout changes (filters, fonts, resizes).
	useEffect(() => {
		const root = layer.current?.parentElement;
		if (!root) return;
		let last = '';
		let raf = 0;
		const update = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(() => {
				const next = place(path, root);
				const key = JSON.stringify(next);
				if (key !== last) {
					last = key;
					setCrew(next);
				}
			});
		};
		update();
		const ro = new ResizeObserver(update);
		ro.observe(root);
		window.addEventListener('resize', update);
		const t = window.setInterval(() => {
			if (!document.hidden) update();
		}, 2500);
		document.fonts?.ready.then(update);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			window.removeEventListener('resize', update);
			window.clearInterval(t);
		};
	}, [path]);

	// Workers off screen stop hammering, so only the ones in view cost anything.
	useEffect(() => {
		const io = new IntersectionObserver(
			entries =>
				entries.forEach(e => {
					const el = e.target as HTMLElement;
					if (e.isIntersecting) delete el.dataset.off;
					else el.dataset.off = '';
				}),
			{ rootMargin: '120px 0px' }
		);
		movers.current.forEach(el => io.observe(el.parentElement!));
		return () => io.disconnect();
	}, [crew]);

	// The double take, running away and coming back.
	const { paused, ready } = useMotionPreference();

	useEffect(() => {
		const root = layer.current?.parentElement;
		const resetWorkers = () => {
			movers.current.forEach(el => {
				delete el.dataset.move;
				delete el.dataset.face;
				el.style.transition = '';
				el.style.transform = '';
			});
		};
		if (!root || !ready || paused) {
			resetWorkers();
			return;
		}
		let disposed = false;
		const touchTimers = new Set<number>();
		const base = pageBox(root);
		const home = new Map(
			crew.map(w => [w.key, { x: base.x + w.x, y: base.y + w.y - FIG / 2 }])
		);
		const info = new Map(crew.map(w => [w.key, w]));
		const pause = () => 5500 + Math.random() * 4400; // five to nine knocks (1.1s each)
		const state = new Map<string, Run>();
		const get = (k: string) => {
			let s = state.get(k);
			if (!s)
				state.set(
					k,
					(s = {
						mode: 'work',
						timer: 0,
						spot: 0,
						next: performance.now() + pause(),
						from: 0,
						to: 0,
						t0: 0,
						ms: 0,
					})
				);
			return s;
		};
		const offset = (s: Run) => {
			if (!s.ms) return s.to;
			const t = Math.min(1, (performance.now() - s.t0) / s.ms);
			return s.from + (s.to - s.from) * t;
		};
		// Pointer in document coordinates.
		let cx = -1e5;
		let cy = -1e5;
		let px = -1e5;
		let py = -1e5;
		let lastDx = 0;
		const sync = () => {
			px = cx + window.scrollX;
			py = cy + window.scrollY;
		};

		const go = (k: string, el: HTMLDivElement, mode: Mode, dx: number) => {
			const s = get(k);
			const from = offset(s);
			const dist = Math.abs(dx - from);
			const speed = mode === 'flee' ? 380 : mode === 'stroll' ? STROLL : 200; // px/s
			const ms = Math.max(
				mode === 'flee' ? 900 : mode === 'stroll' ? 1000 : 1000,
				(dist / speed) * 1000
			);
			Object.assign(s, { mode, from, to: dx, t0: performance.now(), ms });
			el.dataset.move =
				mode === 'flee' ? 'run' : mode === 'stroll' ? 'stroll' : 'walk';
			el.dataset.face = dx < from ? 'left' : 'right';
			el.style.transition = `transform ${ms}ms ${
				mode === 'flee' ? 'cubic-bezier(.3,0,.6,1)' : 'cubic-bezier(.2,0,.3,1)'
			}`;
			el.style.transform = `translateX(${dx}px)`;
			window.clearTimeout(s.timer);
			s.timer = window.setTimeout(() => {
				s.ms = 0;
				if (mode === 'flee') {
					s.mode = 'away';
					// He peeks back after a beat: if the pointer has gone, he returns now,
					// without waiting for it to move again.
					s.timer = window.setTimeout(() => check(false), 700);
				} else {
					settle(k, el, mode === 'stroll');
				}
			}, ms);
		};

		// Back at work, at his current spot. After a stroll he may turn round.
		const settle = (k: string, el: HTMLDivElement, turn: boolean) => {
			const s = get(k);
			const w = info.get(k);
			s.mode = 'work';
			s.next = performance.now() + pause();
			delete el.dataset.move;
			delete el.dataset.face;
			if (!w || !turn) return;
			el.dataset.wdir = Math.random() < 0.5 ? 'left' : 'right';
		};

		// Between bouts of hammering, he gets up, walks a few steps along his edge, and starts
		// again there. One timer for the whole crew; only workers in view wander.
		const wander = window.setInterval(() => {
			const now = performance.now();
			movers.current.forEach((el, k) => {
				const w = info.get(k);
				const s = get(k);
				if (!w || w.stay || s.mode !== 'work' || now < s.next) return;
				if (el.parentElement?.dataset.off !== undefined) return;
				for (let i = 0; i < 6; i++) {
					const to = w.lo + Math.random() * (w.hi - w.lo);
					const d = Math.abs(to - s.spot);
					if (d >= 28 && d <= 90) {
						s.spot = to;
						go(k, el, 'stroll', to);
						return;
					}
				}
				s.next = now + pause();
			});
		}, 500);

		// Startled: he jumps, his hat pops, "!?", he looks at you, then he legs it.
		const spook = (k: string, el: HTMLDivElement) => {
			const s = get(k);
			const h = home.get(k)!;
			// Away from the pointer: come at him from his left and he runs right, from his right and
			// he runs left. Dead centre, he goes the way the pointer was heading.
			const at = h.x + offset(s); // where he is now
			const right = Math.abs(px - at) > 10 ? px < at : lastDx >= 0;
			s.mode = 'spook';
			s.from = s.to = offset(s);
			s.ms = 0;
			el.style.transition = 'none';
			el.style.transform = `translateX(${s.to}px)`;
			el.dataset.move = 'spook';
			el.dataset.face = right ? 'left' : 'right'; // facing the pointer
			window.clearTimeout(s.timer);
			s.timer = window.setTimeout(() => {
				const vw = window.innerWidth;
				const left = h.x - FIG / 2 - window.scrollX; // his home, on screen
				go(k, el, 'flee', right ? vw + 140 - left : -left - 260);
			}, SPOOK_MS);
		};

		// moved: the pointer itself moved. Scrolling alone never scares anyone off;
		// it can only let a worker come back.
		const check = (moved: boolean) => {
			movers.current.forEach((el, k) => {
				const h = home.get(k);
				if (!h) return;
				const s = get(k);
				const d = Math.hypot(px - (h.x + offset(s)), py - h.y);
				const busy =
					s.mode === 'work' || s.mode === 'back' || s.mode === 'stroll';
				if (moved && busy && d < NEAR) spook(k, el);
				else if (
					s.mode === 'away' &&
					Math.hypot(px - (h.x + s.spot), py - h.y) > CLEAR
				)
					go(k, el, 'back', s.spot);
			});
		};

		let raf = 0;
		let moved = false;
		const schedule = (m: boolean) => {
			moved = moved || m;
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				sync();
				check(moved);
				moved = false;
			});
		};
		const onMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			if (e.clientX !== cx && cx > -1e4) lastDx = e.clientX - cx;
			cx = e.clientX;
			cy = e.clientY;
			schedule(true);
		};
		const onLeave = () => {
			cx = cy = -1e5;
			schedule(false);
		};
		// Touch: a tap near a worker startles him; he comes back by himself.
		const onDown = (e: PointerEvent) => {
			if (e.pointerType !== 'touch') return;
			cx = e.clientX;
			cy = e.clientY;
			sync();
			movers.current.forEach((el, k) => {
				const h = home.get(k);
				if (!h || (get(k).mode !== 'work' && get(k).mode !== 'stroll')) return;
				const s = get(k);
				if (Math.hypot(px - (h.x + offset(s)), py - h.y) < NEAR) {
					spook(k, el);
					const tid = window.setTimeout(() => {
						touchTimers.delete(tid);
						if (!disposed && s.mode === 'away') go(k, el, 'back', s.spot);
					}, SPOOK_MS + 2600);
					touchTimers.add(tid);
				}
			});
		};
		const onScroll = () => schedule(false);

		window.addEventListener('pointermove', onMove, { passive: true });
		document.addEventListener('pointerleave', onLeave);
		window.addEventListener('pointerdown', onDown, { passive: true });
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			disposed = true;
			cancelAnimationFrame(raf);
			window.clearInterval(wander);
			window.removeEventListener('pointermove', onMove);
			document.removeEventListener('pointerleave', onLeave);
			window.removeEventListener('pointerdown', onDown);
			window.removeEventListener('scroll', onScroll);
			state.forEach(s => window.clearTimeout(s.timer));
			touchTimers.forEach(tid => window.clearTimeout(tid));
			touchTimers.clear();
			resetWorkers();
		};
	}, [crew, paused, ready]);

	// Re-sync if pointer capability changes while the page is open.
	useEffect(() => watchMedia([FINE_POINTER], () => setCrew(c => [...c])), []);

	return (
		<div className="crew" aria-hidden="true" ref={layer}>
			{crew.map(w => (
				<div
					key={w.key}
					className="cw"
					data-dark={w.dark ? '' : undefined}
					data-pose={w.pose}
					data-dir={w.dir}
					data-tag={w.tagSide}
					style={{
						left: w.x - FIG / 2,
						top: w.y - FIG,
						['--cw-d' as string]: `${w.delay}ms`,
					}}
				>
					<div
						className="cw-move"
						ref={el => {
							if (el) movers.current.set(w.key, el);
							else movers.current.delete(w.key);
						}}
					>
						<span className="cw-tag">{w.tag}</span>
						<span className="cw-alarm">!?</span>
						<Figure pose={w.pose} />
					</div>
				</div>
			))}
		</div>
	);
}

/*
 * The figure, in a 48-unit box drawn at 64px. Each moving part is its own small SVG in its own
 * full-size box, and only those boxes move (transform and opacity), so the browser animates
 * them on the compositor without layout or paint. Two figures share the box: the working pose
 * (kneeling, sitting or standing, hammering from the elbow) and an upright one for the double
 * take, the run and the walk back (arms pumping, hammer held low).
 */
const VB = '0 0 48 48';
type Pt = [number, number];
const at = ([x, y]: Pt) => ({
	transformOrigin: `${((x / 48) * 100).toFixed(2)}% ${((y / 48) * 100).toFixed(2)}%`,
});

type PoseArt = {
	/** Legs, torso, head and the free arm, in one still drawing. */
	body: string[];
	torso: string;
	head: Pt;
	shoulder: Pt;
	elbow: Pt;
	hand: Pt;
	/** Hammer handle (from the hand) and head, at the moment of the strike. */
	handle: string;
	hammer: string;
	spark: string[];
	sparkAt: Pt;
	feet: Pt;
};

const POSES: Record<Pose, PoseArt> = {
	// Down on one knee at the edge, hammering it.
	kneel: {
		body: [
			'M20 34 L24.5 43.6',
			'M20 34 L14.5 38.8 L9.5 43.6',
			'M22 26.5 L25.6 32.4',
		],
		torso: 'M22.6 24.5 L20 34',
		head: [23.8, 17.4],
		shoulder: [23.2, 24.8],
		elbow: [27.4, 30.4],
		hand: [32.4, 34.6],
		handle: 'M32.4 34.6 L37.4 41.2',
		hammer: 'M35.3 43 L39.7 39.6',
		spark: [
			'M33.4 42.8 L31.2 41.6',
			'M33.8 40.7 L32.6 38.6',
			'M37.6 43.4 L40 43',
		],
		sparkAt: [35.3, 43.4],
		feet: [20, 43.6],
	},
	// Sitting on the ledge, legs tucked to one side and an elbow on his knee, tapping away on
	// the other side.
	sit: {
		body: [
			'M20.2 43.2 L14.2 37.2 L9.6 43.6',
			'M20.2 43.4 L11.6 43.6',
			'M21.2 31.6 L17 35.8 L14.4 37',
		],
		torso: 'M20.4 42.4 L21.2 31.2',
		head: [21.8, 24.6],
		shoulder: [21.3, 31.8],
		elbow: [25.6, 36.4],
		hand: [30.8, 38.4],
		handle: 'M30.8 38.4 L35 41.8',
		hammer: 'M33.3 44 L36.7 39.6',
		spark: [
			'M32 43.2 L30.4 41.8',
			'M35.6 43.6 L38 43.2',
			'M34.4 41.4 L35.4 39.6',
		],
		sparkAt: [33.4, 43.6],
		feet: [20, 43.6],
	},
	// On his feet, holding a nail to his sign and knocking it in.
	stand: {
		body: [
			'M21 32.5 L18.6 43.6',
			'M21 32.5 L24.6 43.6',
			'M22 24.2 L26.8 28.4 L31.4 25.4',
		],
		torso: 'M21.8 22.4 L21 32.5',
		head: [22.3, 15.6],
		shoulder: [22, 23.6],
		elbow: [24.2, 29.6],
		hand: [29.6, 27.8],
		handle: 'M29.6 27.8 L32.8 23.4',
		hammer: 'M31.2 21.4 L34.6 25.4',
		spark: [
			'M36 23.4 L38.6 23.4',
			'M35.6 21 L37.6 19.2',
			'M35.6 25.8 L37.6 27.6',
		],
		sparkAt: [35, 23.4],
		feet: [21, 43.6],
	},
};

function Hat({ head: [x, y] }: { head: Pt }) {
	return (
		<>
			<path
				className="w-hatfill"
				d={`M${x - 4.7} ${y - 0.8}a4.8 4.8 0 0 1 9.6 0Z`}
			/>
			<path
				className="w-brim"
				d={`M${x - 5.8} ${y - 0.7}H${x + 6.2}`}
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
		</>
	);
}

// The upright figure: hip, shoulder and head.
const RUN = {
	hip: [22.2, 32] as Pt,
	shoulder: [23.3, 23.6] as Pt,
	head: [24.4, 16] as Pt,
	leg: 'M22.2 32 L24.4 37.8 L23.2 43.6',
	arm: 'M23.3 23.6 L23.4 29.6 L28.2 29',
};

function Figure({ pose }: { pose: Pose }) {
	const P = POSES[pose];
	const [hx, hy] = P.head;
	return (
		<div className="cw-fig">
			<div className="w-pose" style={at(P.feet)}>
				<svg viewBox={VB}>
					{P.body.map((d, i) => (
						// Legs first (thicker), the free arm last.
						<path
							key={d}
							className={i < P.body.length - 1 ? 'w-limb w-thick' : 'w-limb'}
							d={d}
						/>
					))}
					<path className="w-torso" d={P.torso} />
					<circle cx={hx} cy={hy} r="4.3" fill="currentColor" />
					<Hat head={P.head} />
				</svg>
				<div className="w-ua" style={at(P.shoulder)}>
					<svg viewBox={VB}>
						<path
							className="w-limb"
							d={`M${P.shoulder.join(' ')} L${P.elbow.join(' ')}`}
						/>
					</svg>
					<div className="w-fa" style={at(P.elbow)}>
						<svg viewBox={VB}>
							<path className="w-handle" d={P.handle} />
							<path className="w-head" d={P.hammer} />
							<path
								className="w-limb"
								d={`M${P.elbow.join(' ')} L${P.hand.join(' ')}`}
							/>
						</svg>
					</div>
				</div>
				<div className="w-spark" style={at(P.sparkAt)}>
					<svg viewBox={VB}>
						{P.spark.map(d => (
							<path key={d} d={d} />
						))}
					</svg>
				</div>
			</div>
			<div className="w-run" style={at([22, 43.6])}>
				<div className="w-arm w-arm-back" style={at(RUN.shoulder)}>
					<svg viewBox={VB}>
						<path className="w-limb" d={RUN.arm} />
					</svg>
				</div>
				<div className="w-leg w-leg-a" style={at(RUN.hip)}>
					<svg viewBox={VB}>
						<path className="w-limb w-thick" d={RUN.leg} />
					</svg>
				</div>
				<div className="w-leg w-leg-b" style={at(RUN.hip)}>
					<svg viewBox={VB}>
						<path className="w-limb w-thick" d={RUN.leg} />
					</svg>
				</div>
				<svg viewBox={VB}>
					<path className="w-torso" d="M23.4 22.6 L22.2 32" />
					<circle
						cx={RUN.head[0]}
						cy={RUN.head[1]}
						r="4.3"
						fill="currentColor"
					/>
				</svg>
				<div className="w-hat" style={at([RUN.head[0], RUN.head[1] - 1])}>
					<svg viewBox={VB}>
						<Hat head={RUN.head} />
					</svg>
				</div>
				<div className="w-arm w-arm-hammer" style={at(RUN.shoulder)}>
					<svg viewBox={VB}>
						<path className="w-handle" d="M28.2 29 L28.8 36.2" />
						<path className="w-head" d="M26.4 36.5 L31.2 35.9" />
						<path className="w-limb" d={RUN.arm} />
					</svg>
				</div>
			</div>
		</div>
	);
}
