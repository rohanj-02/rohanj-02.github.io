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

		const timers: number[] = [];
		const settle = (el: HTMLElement) => {
			el.classList.remove('rv', 'in');
			el.style.removeProperty('--rv-delay');
		};
		const io = new IntersectionObserver(
			entries => {
				let i = 0;
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					const el = e.target as HTMLElement;
					io.unobserve(el);
					// Things that arrive together (short experience rows) step in 70ms apart.
					const delay = Math.min(i++ * 70, 210);
					el.style.setProperty('--rv-delay', `${delay}ms`);
					el.classList.add('in');
					timers.push(window.setTimeout(() => settle(el), delay + 900));
				}
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		els.forEach(el => {
			el.classList.add('rv');
			io.observe(el);
		});
		// Printing should never catch a row mid-reveal.
		const reveal = () => els.forEach(settle);
		window.addEventListener('beforeprint', reveal);

		return () => {
			io.disconnect();
			timers.forEach(clearTimeout);
			window.removeEventListener('beforeprint', reveal);
			reveal();
		};
	}, [selector]);
}
