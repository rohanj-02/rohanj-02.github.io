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
};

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
		at: 'top',
		x: 0.5,
		dy: 6,
		tag: 'Work in progress',
	},
	{
		page: /^\/$/,
		sel: '#work ol.ledger',
		at: 'top',
		x: 0.36,
		dy: 10,
		narrow: { x: 0.95, dy: 30 },
		tag: 'Working on it',
	},
	{
		page: /^\/$/,
		sel: '#work ol.ledger > li:not([hidden]) figure.art',
		nth: 1,
		at: 'top',
		x: 0.82,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/$/,
		sel: '#experience ol.ledger > li',
		nth: 2,
		at: 'top',
		x: 0.97,
		dy: 18,
		tag: 'Under maintenance',
	},
	{
		page: /^\/$/,
		sel: '.contact .row',
		at: 'top',
		x: 0.5,
		dy: 10,
		tag: 'Hammering out the details',
	},
	// Projects archive: on the cards, not the headings.
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid > li',
		nth: 1,
		at: 'top',
		x: 0.85,
		dy: 4,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid > li',
		nth: 4,
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid.is-compact > li',
		nth: 2,
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid.is-compact > li',
		nth: 6,
		at: 'top',
		x: 0.8,
		dy: 4,
		tag: 'Under maintenance',
	},
	// Case studies: on the body, never on the sticky contents bar or the headings.
	{
		page: /^\/projects\/.+/,
		sel: '.case-meta',
		at: 'top',
		x: 0.97,
		dy: 4,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-sections > section',
		nth: 1,
		at: 'top',
		x: 0.97,
		dy: 26,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-media',
		at: 'top',
		x: 0.92,
		tag: 'Still decorating',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-related-grid > li',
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

type Placed = {
	key: string;
	x: number; // feet, relative to the site root
	y: number;
	tag: string;
	dark: boolean;
	tagRight: boolean;
	delay: number;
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
		out.push({
			key,
			x,
			y: edge - base.y + (s.dy ?? 0),
			tag: s.tag,
			dark: !!el.closest('.dark'),
			tagRight: x < 300,
			delay: -((key.length * 173 + x) % 1100),
		});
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

type Mode = 'work' | 'spook' | 'flee' | 'away' | 'back';
type Run = {
	mode: Mode;
	timer: number;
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
	useEffect(() => {
		const root = layer.current?.parentElement;
		if (!root || prefersReducedMotion()) return;
		const base = pageBox(root);
		const home = new Map(
			crew.map(w => [w.key, { x: base.x + w.x, y: base.y + w.y - FIG / 2 }])
		);
		const state = new Map<string, Run>();
		const get = (k: string) => {
			let s = state.get(k);
			if (!s)
				state.set(
					k,
					(s = { mode: 'work', timer: 0, from: 0, to: 0, t0: 0, ms: 0 })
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
			const speed = mode === 'flee' ? 380 : 200; // px per second
			const ms = Math.max(mode === 'flee' ? 900 : 1000, (dist / speed) * 1000);
			Object.assign(s, { mode, from, to: dx, t0: performance.now(), ms });
			el.dataset.move = mode === 'flee' ? 'run' : 'walk';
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
					s.mode = 'work';
					delete el.dataset.move;
					delete el.dataset.face;
				}
			}, ms);
		};

		// Startled: he jumps, his hat pops, "!?", he looks at you, then he legs it.
		const spook = (k: string, el: HTMLDivElement) => {
			const s = get(k);
			const h = home.get(k)!;
			// Away from the pointer: come at him from his left and he runs right, from his right and
			// he runs left. Dead centre, he goes the way the pointer was heading.
			const right = Math.abs(px - h.x) > 10 ? px < h.x : lastDx >= 0;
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
				if (moved && (s.mode === 'work' || s.mode === 'back') && d < NEAR)
					spook(k, el);
				else if (s.mode === 'away' && Math.hypot(px - h.x, py - h.y) > CLEAR)
					go(k, el, 'back', 0);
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
				if (!h || get(k).mode !== 'work') return;
				if (Math.hypot(px - h.x, py - h.y) < NEAR) {
					spook(k, el);
					window.setTimeout(() => {
						if (get(k).mode === 'away') go(k, el, 'back', 0);
					}, SPOOK_MS + 2600);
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
			window.removeEventListener('pointermove', onMove);
			document.removeEventListener('pointerleave', onLeave);
			window.removeEventListener('pointerdown', onDown);
			window.removeEventListener('scroll', onScroll);
			state.forEach(s => window.clearTimeout(s.timer));
		};
	}, [crew]);

	// Re-sync if reduced motion is switched on while the page is open.
	useEffect(
		() =>
			watchMedia([REDUCED_MOTION, FINE_POINTER], () => setCrew(c => [...c])),
		[]
	);

	return (
		<div className="crew" aria-hidden="true" ref={layer}>
			{crew.map(w => (
				<div
					key={w.key}
					className="cw"
					data-dark={w.dark ? '' : undefined}
					data-tag={w.tagRight ? 'right' : 'left'}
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
						<Figure />
					</div>
				</div>
			))}
		</div>
	);
}

function Figure() {
	return (
		<svg className="cw-fig" viewBox="0 0 48 48">
			<g className="w-body">
				<path className="w-leg w-leg-a" d="M20 34 L24.5 43.6" />
				<path className="w-leg w-leg-b" d="M20 34 L14.5 38.8 L9.5 43.6" />
				<path
					d="M22.6 24.5 L20 34"
					stroke="currentColor"
					strokeWidth="6.2"
					strokeLinecap="round"
				/>
				<path
					className="w-free"
					d="M22 26.5 L26.5 32.5"
					stroke="currentColor"
					strokeWidth="2.8"
					strokeLinecap="round"
				/>
				<circle cx="23.8" cy="17.4" r="4.3" fill="currentColor" />
				<path className="w-hat" d="M19.1 16.6a4.8 4.8 0 0 1 9.6 0Z" />
				<path
					className="w-brim"
					d="M18 16.7H30"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<g className="w-arm">
					<path
						d="M24 24 L32.5 32.5"
						stroke="currentColor"
						strokeWidth="2.8"
						strokeLinecap="round"
					/>
					<path
						className="w-handle"
						d="M32 32 L38.6 39.8"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
					<path
						className="w-head"
						d="M36.2 42.4 L41.6 37.6"
						strokeWidth="3.6"
					/>
				</g>
			</g>
			<g className="w-spark" strokeWidth="1.3" strokeLinecap="round">
				<path d="M41 41.5 L41 38.5" />
				<path d="M43.6 42.2 L45.8 40" />
				<path d="M38.4 42.2 L36.4 40.2" />
			</g>
		</svg>
	);
}
