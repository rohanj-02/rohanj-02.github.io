import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import {
	FINE_POINTER,
	REDUCED_MOTION,
	prefersReducedMotion,
	watchMedia,
} from '@/lib/motion';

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
		sel: '#work ol.ledger > li:not([hidden]) figure.art:not(.wide)',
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
		sel: '.contact .wrap',
		pose: 'stand',
		dir: 'left',
		at: 'top',
		x: 0.96,
		dy: -8,
		narrow: { x: 0.98, dy: -8 }, // phones: clear top margin above the heading and address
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

type Rect = {
	left: number;
	top: number;
	right: number;
	bottom: number;
};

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
	/** Estimated sign width in px, reused when checking stroll direction flips. */
	signW: number;
};

type Placement = {
	crew: Placed[];
	obstacles: Rect[];
	baseW: number;
	observeTargets: HTMLElement[];
};

const PROTECTED_SEL =
	'a.em, .contact h2, .contact p, .contact .row, .nums dl, .case-related-all, .case-toc, nav.top, nav a';
const CLEAR_PAD = 4;
const EDGE_MARGIN = 4;
const SHIFT_STEP = 16;

const otherDir = (d: Dir): Dir => (d === 'left' ? 'right' : 'left');
const tagSideFor = (pose: Pose, dir: Dir): Dir =>
	pose === 'stand' ? dir : otherDir(dir);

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

function elementRects(el: HTMLElement, base: { x: number; y: number }): Rect[] {
	if (el.closest('[hidden]')) return [];
	const style = getComputedStyle(el);
	if (style.display === 'none' || style.visibility === 'hidden') return [];
	if (style.display === 'inline' && el.parentElement) {
		const pb = pageBox(el.parentElement);
		const pr = el.parentElement.getBoundingClientRect();
		const rects = Array.from(el.getClientRects()).filter(
			q => q.width > 0 && q.height > 0
		);
		if (rects.length) {
			return rects.map(q => ({
				left: pb.x + q.left - pr.left - base.x,
				top: pb.y + q.top - pr.top - base.y,
				right: pb.x + q.right - pr.left - base.x,
				bottom: pb.y + q.bottom - pr.top - base.y,
			}));
		}
	}
	if (!el.offsetWidth && !el.offsetHeight) return [];
	const b = pageBox(el);
	return [
		{
			left: b.x - base.x,
			top: b.y - base.y,
			right: b.x - base.x + b.w,
			bottom: b.y - base.y + b.h,
		},
	];
}

function workerCombinedBox(
	x: number,
	y: number,
	pose: Pose,
	tagSide: Dir,
	signW: number
): Rect {
	const figLeft = x - FIG / 2;
	const figRight = x + FIG / 2;
	const figTop = y - FIG;
	const figBottom = y;
	const gap = pose === 'stand' ? 47 : 54;
	const tagLeft = tagSide === 'left' ? figRight - gap - signW : figLeft + gap;
	const tagRight = tagSide === 'left' ? figRight - gap : figLeft + gap + signW;
	return {
		left: Math.min(figLeft, tagLeft),
		top: figTop,
		right: Math.max(figRight, tagRight),
		bottom: figBottom,
	};
}

function intersects(a: Rect, b: Rect, pad = CLEAR_PAD): boolean {
	return (
		a.left < b.right + pad &&
		a.right > b.left - pad &&
		a.top < b.bottom + pad &&
		a.bottom > b.top - pad
	);
}

function isPlacementClear(
	x: number,
	y: number,
	pose: Pose,
	tagSide: Dir,
	signW: number,
	obstacles: Rect[],
	baseW: number
): boolean {
	const box = workerCombinedBox(x, y, pose, tagSide, signW);
	if (box.left < EDGE_MARGIN || box.right > baseW - EDGE_MARGIN) return false;
	return !obstacles.some(r => intersects(box, r));
}

function resetMoverDom(el: HTMLDivElement) {
	el.style.transform = '';
	el.style.transition = '';
	delete el.dataset.move;
	delete el.dataset.face;
	delete el.dataset.wdir;
}

function place(path: string, root: HTMLElement): Placement {
	const base = pageBox(root);
	const narrow = window.innerWidth <= 600;
	const seen = new Set<HTMLElement>();
	const obstacles: Rect[] = [];
	const addProtected = (el: HTMLElement) => {
		if (seen.has(el)) return;
		seen.add(el);
		obstacles.push(...elementRects(el, base));
	};
	root.querySelectorAll<HTMLElement>(PROTECTED_SEL).forEach(addProtected);

	type Candidate = {
		key: string;
		el: HTMLElement;
		spot: Omit<Spot, 'page' | 'sel'>;
		isOops: boolean;
	};
	const candidates: Candidate[] = [];
	Array.from(root.querySelectorAll<HTMLElement>('[data-placeholder]'))
		.slice(0, MAX_OOPS)
		.forEach((el, i) => {
			candidates.push({
				key: `p${i}`,
				el,
				spot: { at: 'top', x: 1, tag: OOPS[i % OOPS.length] },
				isOops: true,
			});
		});
	SPOTS.forEach((s, i) => {
		if (!s.page.test(path)) return;
		const all = Array.from(root.querySelectorAll<HTMLElement>(s.sel));
		const n = s.nth ?? 0;
		const el = all[n < 0 ? all.length + n : n];
		if (el) candidates.push({ key: `s${i}`, el, spot: s, isOops: false });
	});

	// Collect visible non-card-wrapper links across all candidate anchor containers up front
	// so obstacle avoidance does not depend on spot order. Only observe block-level anchors
	// and protected containers with ResizeObserver (skip individual inline <a> links).
	const observeSet = new Set<HTMLElement>();
	seen.forEach(el => {
		if (el.tagName !== 'A') observeSet.add(el);
	});
	for (const c of candidates) {
		observeSet.add(c.el);
		c.el
			.querySelectorAll<HTMLElement>(
				'a:not(.archive-card-link):not(.case-related-card)'
			)
			.forEach(addProtected);
	}

	const placeCandidate = (
		key: string,
		el: HTMLElement,
		s: Omit<Spot, 'page' | 'sel'>
	): Placed | null => {
		if (!el.offsetParent || !el.offsetWidth) return null; // hidden (filtered out, display: none)
		if (getComputedStyle(el).visibility === 'hidden') return null;
		if (s.need) {
			const n = el.querySelector(s.need);
			if (!n || getComputedStyle(n).visibility === 'hidden') return null;
		}

		if (narrow && s.narrow) s = { ...s, ...s.narrow };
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
		const y = edge - base.y + (s.dy ?? 0);
		const minEdgeX = Math.max(left - base.x + FIG / 2 + 6, 8 + FIG / 2);
		const maxEdgeX = Math.min(
			left + width - base.x - FIG / 2 - 6,
			base.w - 8 - FIG / 2
		);
		const prefX = Math.max(
			8 + FIG / 2,
			Math.min(base.w - 8 - FIG / 2, left + width * s.x - base.x)
		);
		const pose = s.pose ?? 'kneel';
		const prefDir: Dir = s.dir ?? 'right';
		const signW = s.tag.length * (narrow ? 7.4 : 8.6) + 22;

		const tryAt = (
			cx: number
		): { x: number; dir: Dir; tagSide: Dir } | null => {
			for (const d of [prefDir, otherDir(prefDir)] as Dir[]) {
				const ts = tagSideFor(pose, d);
				if (isPlacementClear(cx, y, pose, ts, signW, obstacles, base.w)) {
					return { x: cx, dir: d, tagSide: ts };
				}
			}
			return null;
		};

		let chosen = tryAt(prefX);
		if (!chosen && maxEdgeX >= minEdgeX) {
			const maxSpan = Math.max(prefX - minEdgeX, maxEdgeX - prefX);
			for (
				let delta = SHIFT_STEP;
				delta <= maxSpan + SHIFT_STEP;
				delta += SHIFT_STEP
			) {
				const xs = [prefX - delta, prefX + delta].filter(
					cx => cx >= minEdgeX && cx <= maxEdgeX
				);
				for (const cx of xs) {
					chosen = tryAt(cx);
					if (chosen) break;
				}
				if (chosen) break;
			}
		}
		if (!chosen) return null;

		const { x, dir, tagSide } = chosen;
		let lo = Math.min(0, Math.max(-WANDER, minEdgeX - x));
		let hi = Math.max(0, Math.min(WANDER, maxEdgeX - x));
		// He carries his sign as he wanders: keep it on the page and clear of protected boxes.
		const box = workerCombinedBox(x, y, pose, tagSide, signW);
		const relLeft = box.left - x;
		const relRight = box.right - x;
		lo = Math.max(lo, EDGE_MARGIN - relLeft - x);
		hi = Math.min(hi, base.w - EDGE_MARGIN - relRight - x);
		for (const r of obstacles) {
			if (box.top >= r.bottom + CLEAR_PAD || box.bottom <= r.top - CLEAR_PAD)
				continue;
			if (r.right + CLEAR_PAD <= box.left) {
				lo = Math.max(lo, r.right + CLEAR_PAD - (x + relLeft));
			} else if (r.left - CLEAR_PAD >= box.right) {
				hi = Math.min(hi, r.left - CLEAR_PAD - (x + relRight));
			}
		}
		lo = Math.min(0, lo);
		hi = Math.max(0, hi);

		return {
			key,
			x,
			y,
			tag: s.tag,
			dark: !!el.closest('.dark'),
			pose,
			dir,
			tagSide,
			delay: -((key.length * 173 + x) % 1100),
			stay: !!s.stay,
			lo,
			hi,
			signW,
		};
	};
	const out: Placed[] = [];
	const oops: Placed[] = [];
	for (const c of candidates) {
		const placed = placeCandidate(c.key, c.el, c.spot);
		if (!placed) continue;
		if (c.isOops) oops.push(placed);
		else out.push(placed);
	}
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
	return {
		crew: picked,
		obstacles,
		baseW: base.w,
		observeTargets: Array.from(observeSet),
	};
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
	const [filterEpoch, setFilterEpoch] = useState(0);
	const [mediaEpoch, setMediaEpoch] = useState(0);
	const movers = useRef(new Map<string, HTMLDivElement>());
	const homeRef = useRef(new Map<string, { x: number; y: number }>());
	const infoRef = useRef(new Map<string, Placed>());
	const stateRef = useRef(new Map<string, Run>());
	const layoutRef = useRef<{ obstacles: Rect[]; baseW: number }>({
		obstacles: [],
		baseW: 0,
	});

	// Find the spots, and keep them in place as the layout changes (filters, fonts, resizes,
	// lazy images, accordions, or anchor/obstacle box shifts).
	useEffect(() => {
		const root = layer.current?.parentElement;
		if (!root) return;
		let last = '';
		let raf = 0;
		let cancelled = false;
		const observed = new Set<Element>([root]);
		const ro = new ResizeObserver(() => update());
		ro.observe(root);

		const syncObserved = (targets: HTMLElement[]) => {
			const wanted = new Set<Element>([root, ...targets]);
			observed.forEach(el => {
				if (!wanted.has(el)) {
					ro.unobserve(el);
					observed.delete(el);
				}
			});
			wanted.forEach(el => {
				if (!observed.has(el)) {
					ro.observe(el);
					observed.add(el);
				}
			});
		};

		const update = () => {
			if (cancelled) return;
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(() => {
				if (cancelled) return;
				const next = place(path, root);
				layoutRef.current = {
					obstacles: next.obstacles,
					baseW: next.baseW,
				};
				syncObserved(next.observeTargets);
				const key = JSON.stringify(next.crew);
				if (key !== last) {
					last = key;
					setCrew(next.crew);
				}
			});
		};
		const onFilterChange = () => {
			if (cancelled) return;
			setFilterEpoch(n => n + 1);
			update();
		};
		const onLoad = (e: Event) => {
			if (e.target instanceof HTMLImageElement) update();
		};
		const onToggle = (e: Event) => {
			if (e.target instanceof HTMLDetailsElement) update();
		};
		update();
		window.addEventListener('resize', update);
		root.addEventListener('load', onLoad, true);
		root.addEventListener('toggle', onToggle, true);
		const ledger = root.querySelector('#work ol.ledger');
		const archiveGrids = Array.from(root.querySelectorAll('.archive-grid'));
		const mo =
			ledger || archiveGrids.length
				? new MutationObserver(onFilterChange)
				: null;
		if (ledger && mo) {
			mo.observe(ledger, {
				subtree: true,
				attributes: true,
				attributeFilter: ['hidden'],
			});
		}
		if (mo) {
			archiveGrids.forEach(grid => mo.observe(grid, { childList: true }));
		}
		document.fonts?.ready.then(update);
		return () => {
			cancelled = true;
			cancelAnimationFrame(raf);
			ro.disconnect();
			mo?.disconnect();
			window.removeEventListener('resize', update);
			root.removeEventListener('load', onLoad, true);
			root.removeEventListener('toggle', onToggle, true);
		};
	}, [path]);

	// Keep home/info refs in sync on layout updates without disrupting mid-stroll/mid-flee workers;
	// only prune workers removed from crew or clamp idle workers whose bounds shrank.
	useEffect(() => {
		const root = layer.current?.parentElement;
		if (root) {
			const base = pageBox(root);
			homeRef.current = new Map(
				crew.map(w => [w.key, { x: base.x + w.x, y: base.y + w.y - FIG / 2 }])
			);
		}
		const nextInfo = new Map(crew.map(w => [w.key, w]));
		infoRef.current = nextInfo;

		stateRef.current.forEach((s, k) => {
			const w = nextInfo.get(k);
			if (!w) {
				window.clearTimeout(s.timer);
				stateRef.current.delete(k);
				const el = movers.current.get(k);
				if (el) resetMoverDom(el);
				return;
			}
			if (s.mode === 'work' && (s.spot < w.lo || s.spot > w.hi)) {
				const clamped = Math.max(w.lo, Math.min(w.hi, s.spot));
				s.spot = s.from = s.to = clamped;
				const el = movers.current.get(k);
				if (el) {
					el.style.transition = '';
					el.style.transform = clamped ? `translateX(${clamped}px)` : '';
				}
			}
		});
	}, [crew]);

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

	// The double take, running away and coming back. Only tears down and resets DOM motion state
	// on route, filter, or reduced-motion/pointer media changes (not on resize/font re-places).
	useEffect(() => {
		void path;
		void filterEpoch;
		void mediaEpoch;
		const root = layer.current?.parentElement;
		if (!root || prefersReducedMotion()) return;
		const activeMovers = movers.current;
		const state = stateRef.current;
		const pause = () => 5500 + Math.random() * 4400; // five to nine knocks (1.1s each)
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

		// Back at work, at his current spot. After a stroll he may turn round if his sign still fits.
		const settle = (k: string, el: HTMLDivElement, turn: boolean) => {
			const s = get(k);
			const w = infoRef.current.get(k);
			s.mode = 'work';
			s.next = performance.now() + pause();
			delete el.dataset.move;
			delete el.dataset.face;
			if (!w || !turn) return;
			const want: Dir = Math.random() < 0.5 ? 'left' : 'right';
			const { obstacles, baseW } = layoutRef.current;
			const atX = w.x + s.spot;
			const fits = (d: Dir) =>
				isPlacementClear(
					atX,
					w.y,
					w.pose,
					tagSideFor(w.pose, d),
					w.signW,
					obstacles,
					baseW || pageBox(root).w
				);
			el.dataset.wdir = fits(want)
				? want
				: fits(otherDir(want))
					? otherDir(want)
					: w.dir;
		};

		// Between bouts of hammering, he gets up, walks a few steps along his edge, and starts
		// again there. One timer for the whole crew; only workers in view wander.
		const wander = window.setInterval(() => {
			const now = performance.now();
			movers.current.forEach((el, k) => {
				const w = infoRef.current.get(k);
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
			const h = homeRef.current.get(k);
			if (!h) return;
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
				const curHome = homeRef.current.get(k) ?? h;
				const vw = window.innerWidth;
				const left = curHome.x - FIG / 2 - window.scrollX; // his home, on screen
				go(k, el, 'flee', right ? vw + 140 - left : -left - 260);
			}, SPOOK_MS);
		};

		// moved: the pointer itself moved. Scrolling alone never scares anyone off;
		// it can only let a worker come back.
		const check = (moved: boolean) => {
			movers.current.forEach((el, k) => {
				const h = homeRef.current.get(k);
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
		const touchTimers = new Set<number>();
		// Touch: a tap near a worker startles him; he comes back by himself.
		const onDown = (e: PointerEvent) => {
			if (e.pointerType !== 'touch') return;
			cx = e.clientX;
			cy = e.clientY;
			sync();
			movers.current.forEach((el, k) => {
				const h = homeRef.current.get(k);
				if (!h || (get(k).mode !== 'work' && get(k).mode !== 'stroll')) return;
				const s = get(k);
				if (Math.hypot(px - (h.x + offset(s)), py - h.y) < NEAR) {
					spook(k, el);
					const tid = window.setTimeout(() => {
						touchTimers.delete(tid);
						if (s.mode === 'away') go(k, el, 'back', s.spot);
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
			cancelAnimationFrame(raf);
			window.clearInterval(wander);
			window.removeEventListener('pointermove', onMove);
			document.removeEventListener('pointerleave', onLeave);
			window.removeEventListener('pointerdown', onDown);
			window.removeEventListener('scroll', onScroll);
			state.forEach(s => window.clearTimeout(s.timer));
			state.clear();
			touchTimers.forEach(tid => window.clearTimeout(tid));
			activeMovers.forEach(resetMoverDom);
		};
	}, [path, filterEpoch, mediaEpoch]);

	// Re-sync if reduced motion is switched on while the page is open.
	useEffect(
		() =>
			watchMedia([REDUCED_MOTION, FINE_POINTER], () =>
				setMediaEpoch(n => n + 1)
			),
		[]
	);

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
