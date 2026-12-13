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
 * Get the pointer right up to a worker and he drops his tag and runs off the nearest edge of the screen.
 * Move away and he walks back and gets on with it. On touch, a tap near him does the same, and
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
};

const OOPS = [
	"Oops, you weren't supposed to see this",
	'Sorry, not finished yet',
	'Nothing to see here (yet)',
];

const SPOTS: Spot[] = [
	// Home
	{
		page: /^\/$/,
		sel: '.hero .pframe',
		at: 'top',
		x: 0.44,
		dy: 8,
		tag: 'Work in progress',
	},
	{
		page: /^\/$/,
		sel: '#work .head',
		at: 'bottom',
		x: 1,
		tag: 'Working on it',
	},
	{
		page: /^\/$/,
		sel: '#work .tabs button',
		nth: -1,
		at: 'top',
		x: 0.85,
		tag: 'Under maintenance',
	},
	{
		page: /^\/$/,
		sel: '#work ol.ledger > li:not([hidden])',
		nth: 1,
		at: 'top',
		x: 0.97,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/$/,
		sel: '#experience ol.ledger',
		at: 'bottom',
		x: 1,
		tag: 'Under maintenance',
	},
	{
		page: /^\/$/,
		sel: '#experience .head h2',
		at: 'top',
		x: 1,
		text: true,
		tag: 'Still adding to this',
	},
	{
		page: /^\/$/,
		sel: '.contact h2',
		at: 'top',
		x: 1,
		text: true,
		tag: 'Hammering out the details',
	},
	// Projects archive
	{
		page: /^\/projects\/?$/,
		sel: '.archive-title',
		at: 'top',
		x: 1,
		text: true,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-section-h',
		at: 'bottom',
		x: 1,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-section-h',
		nth: 1,
		at: 'bottom',
		x: 1,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/projects\/?$/,
		sel: '.archive-grid > *',
		nth: 2,
		at: 'top',
		x: 0.9,
		tag: 'Under maintenance',
	},
	// Case studies
	{
		page: /^\/projects\/.+/,
		sel: '.case-title',
		at: 'top',
		x: 1,
		text: true,
		tag: 'Under construction',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-toc',
		at: 'top',
		x: 1,
		tag: 'Working on it',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-sections h2',
		nth: 1,
		at: 'top',
		x: 1,
		text: true,
		tag: 'Improvements are coming',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-sections h2',
		nth: 3,
		at: 'top',
		x: 1,
		text: true,
		tag: 'Under maintenance',
	},
	{
		page: /^\/projects\/.+/,
		sel: '.case-media',
		at: 'top',
		x: 0.92,
		tag: 'Still decorating',
	},
];

const MAX_OOPS = 3;
const FIG = 64; // worker box, px
const NEAR = 46; // pointer distance from his middle that scares him off: practically touching
const CLEAR = 200; // how far the pointer must be before he comes back

type Placed = {
	key: string;
	x: number; // feet, relative to the site root
	y: number;
	tag: string;
	dark: boolean;
	tagRight: boolean;
	delay: number;
};

function rectOf(el: Element, text?: boolean): DOMRect {
	if (text) {
		const r = document.createRange();
		r.selectNodeContents(el);
		const rects = Array.from(r.getClientRects()).filter(q => q.width > 0);
		// The first line's top, the last line's right end.
		if (rects.length) {
			const first = rects[0];
			const last = rects[rects.length - 1];
			return new DOMRect(
				first.left,
				first.top,
				last.right - first.left,
				last.bottom - first.top
			);
		}
	}
	return el.getBoundingClientRect();
}

function place(path: string, root: HTMLElement): Placed[] {
	const base = root.getBoundingClientRect();
	const out: Placed[] = [];
	const add = (key: string, el: Element, s: Omit<Spot, 'page' | 'sel'>) => {
		const r = rectOf(el, s.text);
		if (!r.width || !r.height) return; // hidden (filtered out, display: none)
		const style = getComputedStyle(el);
		if (style.visibility === 'hidden') return;
		const edge = s.at === 'top' ? r.top + 4 : r.bottom - 3;
		let x = r.left + r.width * s.x - base.left;
		x = Math.max(8 + FIG / 2, Math.min(base.width - 8 - FIG / 2, x));
		out.push({
			key,
			x,
			y: edge - base.top + (s.dy ?? 0),
			tag: s.tag,
			dark: !!el.closest('.dark'),
			tagRight: x < 300,
			delay: -((key.length * 173) % 1100),
		});
	};
	SPOTS.forEach((s, i) => {
		if (!s.page.test(path)) return;
		const all = Array.from(root.querySelectorAll(s.sel));
		const el = all[(s.nth ?? 0) < 0 ? all.length + (s.nth ?? 0) : (s.nth ?? 0)];
		if (el) add(`s${i}`, el, s);
	});
	Array.from(root.querySelectorAll('[data-placeholder]'))
		.slice(0, MAX_OOPS)
		.forEach((el, i) =>
			add(`p${i}`, el, { at: 'top', x: 1, tag: OOPS[i % OOPS.length] })
		);
	return out;
}

type Mode = 'work' | 'flee' | 'away' | 'back';

export default function ConstructionCrew() {
	const { asPath } = useRouter();
	const path = asPath.split(/[?#]/)[0];
	const layer = useRef<HTMLDivElement>(null);
	const [crew, setCrew] = useState<Placed[]>([]);
	const movers = useRef(new Map<string, HTMLDivElement>());

	// Find the spots, and keep them in place as the layout moves.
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
		ro.observe(document.body);
		window.addEventListener('resize', update);
		const t = window.setInterval(update, 1200);
		document.fonts?.ready.then(update);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			window.removeEventListener('resize', update);
			window.clearInterval(t);
		};
	}, [path]);

	// Running away and coming back.
	useEffect(() => {
		const root = layer.current?.parentElement;
		if (!root || prefersReducedMotion()) return;
		const state = new Map<string, { mode: Mode; timer: number }>();
		const get = (k: string) => {
			let s = state.get(k);
			if (!s) state.set(k, (s = { mode: 'work', timer: 0 }));
			return s;
		};
		let px = -1e5;
		let py = -1e5;

		const go = (k: string, el: HTMLDivElement, mode: Mode, dx: number) => {
			const s = get(k);
			s.mode = mode;
			const cur = el.getBoundingClientRect();
			const home = el.parentElement!.getBoundingClientRect();
			const from = cur.left - home.left;
			const dist = Math.abs(dx - from);
			const speed = mode === 'flee' ? 380 : 200; // px per second
			const ms = Math.max(mode === 'flee' ? 900 : 1000, (dist / speed) * 1000);
			el.dataset.move = mode === 'flee' ? 'run' : 'walk';
			el.dataset.face = dx < from ? 'left' : 'right';
			el.style.transition = `transform ${ms}ms ${
				mode === 'flee' ? 'cubic-bezier(.3,0,.6,1)' : 'cubic-bezier(.2,0,.3,1)'
			}`;
			el.style.transform = `translateX(${dx}px)`;
			window.clearTimeout(s.timer);
			s.timer = window.setTimeout(() => {
				if (mode === 'flee') {
					s.mode = 'away';
					// He peeks back after a beat: if the pointer has gone, he returns now,
					// without waiting for it to move again.
					s.timer = window.setTimeout(check, 700);
				} else {
					s.mode = 'work';
					delete el.dataset.move;
					delete el.dataset.face;
				}
			}, ms);
		};

		const flee = (k: string, el: HTMLDivElement) => {
			const home = el.parentElement!.getBoundingClientRect();
			const vw = window.innerWidth;
			const right = px < home.left + FIG / 2; // run away from the pointer
			const dx = right ? vw + 140 - home.left : -home.left - 260;
			go(k, el, 'flee', dx);
		};

		const check = () => {
			movers.current.forEach((el, k) => {
				const s = get(k);
				const r = el.getBoundingClientRect();
				const home = el.parentElement!.getBoundingClientRect();
				const cx = r.left + r.width / 2;
				const cy = r.top + r.height / 2;
				const near = Math.hypot(px - cx, py - cy) < NEAR;
				const hx = home.left + FIG / 2;
				const hy = home.top + FIG / 2;
				const clear = Math.hypot(px - hx, py - hy) > CLEAR;
				if ((s.mode === 'work' || s.mode === 'back') && near) flee(k, el);
				else if (s.mode === 'away' && clear) go(k, el, 'back', 0);
			});
		};

		const onMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			px = e.clientX;
			py = e.clientY;
			check();
		};
		const onLeave = () => {
			px = py = -1e5;
			check();
		};
		// Touch: a tap near a worker sends him off; he comes back by himself.
		const onDown = (e: PointerEvent) => {
			if (e.pointerType !== 'touch') return;
			movers.current.forEach((el, k) => {
				const r = el.getBoundingClientRect();
				const d = Math.hypot(
					e.clientX - (r.left + r.width / 2),
					e.clientY - (r.top + r.height / 2)
				);
				if (d < NEAR && get(k).mode === 'work') {
					px = e.clientX;
					py = e.clientY;
					flee(k, el);
					window.setTimeout(() => {
						if (get(k).mode === 'away') go(k, el, 'back', 0);
					}, 2600);
				}
			});
		};
		// Scrolling moves the page under a still pointer.
		const onScroll = () => check();

		window.addEventListener('pointermove', onMove, { passive: true });
		document.addEventListener('pointerleave', onLeave);
		window.addEventListener('pointerdown', onDown, { passive: true });
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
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
