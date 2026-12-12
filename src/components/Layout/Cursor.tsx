import { useEffect, useRef } from 'react';
import {
	FINE_POINTER,
	REDUCED_MOTION,
	prefersReducedMotion,
	watchMedia,
} from '@/lib/motion';

/*
 * A crimson dot with a trailing ring, for mouse and trackpad only. Over links and buttons the
 * ring grows and the dot steps aside; over text the dot becomes a caret; over form fields the
 * native cursor comes back. Touch screens and reduced motion never get it, and both elements are
 * pointer-events: none, so clicks, selection and focus rings work as before.
 */

const INTERACTIVE =
	'a[href], button, [role="button"], summary, label, [tabindex]:not([tabindex="-1"])';
const NATIVE =
	'input, textarea, select, iframe, video, [contenteditable]:not([contenteditable="false"])';
const DARK = '.dark, .bar, .site-footer';

const hasOwnText = (el: Element) => {
	for (const n of Array.from(el.childNodes))
		if (n.nodeType === 3 && n.textContent && n.textContent.trim()) return true;
	return false;
};

export default function Cursor() {
	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = rootRef.current;
		const dot = root?.querySelector<HTMLElement>('.cur-dot');
		const ring = root?.querySelector<HTMLElement>('.cur-ring');
		if (!root || !dot || !ring) return;
		const html = document.documentElement;

		let teardown: (() => void) | null = null;

		const setup = () => {
			html.classList.add('has-cursor');
			let x = 0;
			let y = 0;
			let rx = 0;
			let ry = 0;
			let raf = 0;
			let last = 0;
			let shown = false;

			const place = (el: HTMLElement, px: number, py: number) => {
				el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
			};
			// The ring eases toward the pointer and the loop stops once it has caught up.
			const follow = (t: number) => {
				const dt = Math.min(64, t - last || 16);
				last = t;
				const k = 1 - Math.pow(1 - 0.24, dt / 16.67);
				rx += (x - rx) * k;
				ry += (y - ry) * k;
				place(ring, rx, ry);
				if (Math.abs(x - rx) + Math.abs(y - ry) > 0.2) {
					raf = requestAnimationFrame(follow);
				} else {
					place(ring, (rx = x), (ry = y));
					raf = 0;
				}
			};
			const hide = () => {
				shown = false;
				delete root.dataset.on;
			};
			const onMove = (e: PointerEvent) => {
				if (e.pointerType === 'touch') return hide();
				x = e.clientX;
				y = e.clientY;
				place(dot, x, y);
				if (!shown) {
					shown = true;
					rx = x;
					ry = y;
					place(ring, x, y);
					root.dataset.on = '';
				}
				if (!raf) {
					last = performance.now();
					raf = requestAnimationFrame(follow);
				}
			};
			const onOver = (e: Event) => {
				const t = e.target instanceof Element ? e.target : null;
				if (!t) return;
				const mode = t.closest(NATIVE)
					? 'native'
					: t.closest(INTERACTIVE)
						? 'link'
						: hasOwnText(t)
							? 'text'
							: 'default';
				if (root.dataset.mode !== mode) root.dataset.mode = mode;
				const tone = t.closest(DARK) ? 'dark' : 'light';
				if (root.dataset.tone !== tone) root.dataset.tone = tone;
			};
			const onDown = (e: PointerEvent) => {
				if (e.pointerType !== 'touch') root.dataset.press = '';
			};
			const onUp = () => delete root.dataset.press;
			const onOut = (e: PointerEvent) => {
				if (!e.relatedTarget) hide();
			};

			const opts = { passive: true } as const;
			window.addEventListener('pointermove', onMove, opts);
			document.addEventListener('pointerover', onOver, opts);
			window.addEventListener('pointerdown', onDown, opts);
			window.addEventListener('pointerup', onUp, opts);
			document.addEventListener('pointerout', onOut, opts);
			window.addEventListener('blur', hide);

			return () => {
				cancelAnimationFrame(raf);
				window.removeEventListener('pointermove', onMove);
				document.removeEventListener('pointerover', onOver);
				window.removeEventListener('pointerdown', onDown);
				window.removeEventListener('pointerup', onUp);
				document.removeEventListener('pointerout', onOut);
				window.removeEventListener('blur', hide);
				html.classList.remove('has-cursor');
				hide();
			};
		};

		const sync = () => {
			const want =
				window.matchMedia(FINE_POINTER).matches && !prefersReducedMotion();
			if (!want) {
				teardown?.();
				teardown = null;
			} else if (!teardown) {
				teardown = setup();
			}
		};
		sync();
		const unwatch = watchMedia([FINE_POINTER, REDUCED_MOTION], sync);
		return () => {
			unwatch();
			teardown?.();
		};
	}, []);

	return (
		<div className="cursor" aria-hidden="true" ref={rootRef}>
			<span className="cur-ring">
				<i />
			</span>
			<span className="cur-dot">
				<i />
			</span>
		</div>
	);
}
