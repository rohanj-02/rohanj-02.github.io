import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { FINE_POINTER, REDUCED_MOTION, watchMedia } from '@/lib/motion';

/*
 * The site cursor (see DESIGN.md, "Cursor"): a navy arrow with a chalk edge that turns into a
 * crimson pointing hand over anything you can click, and back again. The two shapes swap with a
 * short scale-and-turn so the change is felt, not just seen.
 *
 * It follows the pointer exactly (no easing, no trail), only with a mouse or trackpad and only
 * when motion is allowed. Otherwise the same two shapes are plain CSS cursors (motion.css), and
 * form fields always keep the text caret.
 */

const CLICKABLE =
	'a[href], button:not(:disabled), [role="button"], summary, label[for], select';
const FIELD =
	'input:not([type="button"], [type="submit"], [type="checkbox"], [type="radio"]), textarea, [contenteditable="true"]';

export default function Cursor() {
	const ref = useRef<HTMLDivElement>(null);
	const router = useRouter();

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		let teardown: (() => void) | null = null;

		const setup = () => {
			const root = document.documentElement;
			let x = -100;
			let y = -100;
			let raf = 0;

			const classify = (t: EventTarget | null) => {
				const n = t instanceof Element ? t : null;
				el.toggleAttribute('data-link', !!n?.closest(CLICKABLE));
				el.toggleAttribute('data-field', !!n?.closest(FIELD));
			};
			const onMove = (e: PointerEvent) => {
				if (e.pointerType === 'touch') return;
				x = e.clientX;
				y = e.clientY;
				el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
				root.classList.add('has-cursor');
				el.setAttribute('data-on', '');
				classify(e.target);
			};
			// Scrolling, clicks, or route changes can change what sits under a still pointer.
			const scheduleClassify = () => {
				if (raf || !el.hasAttribute('data-on')) return;
				raf = requestAnimationFrame(() => {
					raf = 0;
					if (!el.hasAttribute('data-on')) return;
					classify(document.elementFromPoint(x, y));
				});
			};
			const hide = () => {
				root.classList.remove('has-cursor');
				el.removeAttribute('data-on');
			};
			const onOut = (e: PointerEvent) => {
				if (e.pointerType === 'touch') return;
				if (!e.relatedTarget) hide();
			};
			const onDown = (e: PointerEvent) => {
				if (e.pointerType === 'touch') return;
				el.setAttribute('data-press', '');
			};
			const onUp = () => el.removeAttribute('data-press');
			const onBlur = () => {
				hide();
				onUp();
			};
			const onRouteChange = () => {
				onUp();
				scheduleClassify();
			};

			window.addEventListener('pointermove', onMove, { passive: true });
			window.addEventListener('scroll', scheduleClassify, { passive: true });
			window.addEventListener('click', scheduleClassify, { passive: true });
			document.addEventListener('pointerout', onOut, { passive: true });
			window.addEventListener('pointerdown', onDown, { passive: true });
			window.addEventListener('pointerup', onUp, { passive: true });
			window.addEventListener('pointercancel', onUp, { passive: true });
			window.addEventListener('blur', onBlur);
			router.events.on('routeChangeComplete', onRouteChange);

			return () => {
				cancelAnimationFrame(raf);
				hide();
				onUp();
				window.removeEventListener('pointermove', onMove);
				window.removeEventListener('scroll', scheduleClassify);
				window.removeEventListener('click', scheduleClassify);
				document.removeEventListener('pointerout', onOut);
				window.removeEventListener('pointerdown', onDown);
				window.removeEventListener('pointerup', onUp);
				window.removeEventListener('pointercancel', onUp);
				window.removeEventListener('blur', onBlur);
				router.events.off('routeChangeComplete', onRouteChange);
			};
		};

		const sync = () => {
			const want =
				window.matchMedia(FINE_POINTER).matches &&
				!window.matchMedia(REDUCED_MOTION).matches;
			if (want && !teardown) teardown = setup();
			else if (!want && teardown) {
				teardown();
				teardown = null;
			}
		};
		sync();
		const unwatch = watchMedia([FINE_POINTER, REDUCED_MOTION], sync);
		return () => {
			unwatch();
			teardown?.();
		};
	}, [router.events]);

	return (
		<div className="cursor" aria-hidden="true" ref={ref}>
			<svg className="c-arrow" width="28" height="28" viewBox="0 0 28 28">
				<path
					d="M4 3 L4 21.5 L8.6 17.3 L11.9 24.6 L14.9 23.3 L11.7 16.2 L18 16.1 Z"
					fill="#1a2331"
					stroke="#fcfbfb"
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
			</svg>
			<svg className="c-hand" width="28" height="28" viewBox="0 0 28 28">
				<path
					d="M7.6 4.5a2 2 0 0 1 4 0V11.9a1.8 1.8 0 0 1 3.6 0V12.7a1.7 1.7 0 0 1 3.4 0V13.7a1.5 1.5 0 0 1 3 0V18.6c0 3.4-2.6 6-6 6h-2.6c-2 0-3.5-.8-4.7-2.3L4.6 17.4c-.8-1-.5-2.3.5-2.9c.9-.5 2-.3 2.6.5L7.6 15.4Z"
					fill="#d23047"
					stroke="#fcfbfb"
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
				<path
					d="M11.6 12.6V15.6M15.2 13.4V15.9M18.6 14.4V16.2"
					fill="none"
					stroke="#fcfbfb"
					strokeWidth="1"
					strokeLinecap="round"
				/>
			</svg>
		</div>
	);
}
