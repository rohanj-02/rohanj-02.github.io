import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * Fades the matched elements up as they first scroll into view, once. The hidden state is a
 * class this hook adds, and only to elements still below the fold when it runs, so the server
 * render, a page without JavaScript and reduced motion all show everything straight away.
 */
export default function useReveal(selector: string) {
	useEffect(() => {
		if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
		const fold = window.innerHeight * 0.92;
		const els = Array.from(document.querySelectorAll<HTMLElement>(selector))
			// Rows hidden by the track filter measure 0 and are left alone.
			.filter(el => el.getBoundingClientRect().top > fold);
		if (!els.length) return;

		const pending = new Set<HTMLElement>(els);
		const timers: number[] = [];
		let raf = 0;

		const isHidden = (el: HTMLElement, rect: DOMRectReadOnly) =>
			el.hidden || (rect.width === 0 && rect.height === 0);

		const settle = (el: HTMLElement) => {
			pending.delete(el);
			io.unobserve(el);
			el.classList.remove('rv', 'in');
			el.style.removeProperty('--rv-delay');
		};

		const detach = () => {
			io.disconnect();
			if (raf) {
				window.cancelAnimationFrame(raf);
				raf = 0;
			}
			window.removeEventListener('scroll', scheduleSweep);
			window.removeEventListener('hashchange', scheduleSweep);
		};

		const sweep = () => {
			const atBottom =
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 2;
			for (const el of Array.from(pending)) {
				const rect = el.getBoundingClientRect();
				if (isHidden(el, rect)) continue;
				if (rect.bottom <= 0 || (atBottom && rect.top < window.innerHeight)) {
					settle(el);
				}
			}
			if (!pending.size) detach();
		};

		const scheduleSweep = () => {
			if (raf || !pending.size) return;
			raf = window.requestAnimationFrame(() => {
				raf = 0;
				sweep();
			});
		};

		const io = new IntersectionObserver(
			entries => {
				let i = 0;
				for (const e of entries) {
					const el = e.target as HTMLElement;
					if (!e.isIntersecting) {
						if (
							!isHidden(el, e.boundingClientRect) &&
							e.boundingClientRect.bottom <= 0
						) {
							settle(el);
						}
						continue;
					}
					pending.delete(el);
					io.unobserve(el);
					// Things that arrive together (short experience rows) step in 70ms apart.
					const delay = Math.min(i++ * 70, 210);
					el.style.setProperty('--rv-delay', `${delay}ms`);
					el.classList.add('in');
					timers.push(window.setTimeout(() => settle(el), delay + 900));
				}
				if (!pending.size) detach();
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		els.forEach(el => {
			el.classList.add('rv');
			io.observe(el);
		});
		window.addEventListener('scroll', scheduleSweep, { passive: true });
		window.addEventListener('hashchange', scheduleSweep);
		// Printing should never catch a row mid-reveal.
		const reveal = () => {
			els.forEach(settle);
			detach();
		};
		window.addEventListener('beforeprint', reveal);

		return () => {
			detach();
			timers.forEach(clearTimeout);
			window.removeEventListener('beforeprint', reveal);
			reveal();
		};
	}, [selector]);
}
