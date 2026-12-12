import { useEffect, useRef } from 'react';
import { DIAGRAMS } from './art';
import { DiagramKind } from '@/data/home';
import { prefersReducedMotion } from '@/lib/motion';

const SHAPES = 'path, rect, line, polyline, polygon, circle, ellipse';

/** Line-art method diagrams. The SVG bodies are static markup kept in art.ts. */
export default function Diagram({ kind }: { kind: DiagramKind }) {
	const d = DIAGRAMS[kind];
	const ref = useRef<SVGSVGElement>(null);

	// The first time a diagram scrolls into view its lines draw themselves, as if being
	// ruled in, and the labels follow. Diagrams already on screen are left as they are.
	useEffect(() => {
		const svg = ref.current;
		if (!svg || prefersReducedMotion() || !('IntersectionObserver' in window))
			return;

		let state: 'idle' | 'armed' | 'done' = 'idle';
		let first = true;
		let timer = 0;
		let drawn: SVGGeometryElement[] = [];
		let faded: Element[] = [];

		const arm = () => {
			drawn = [];
			faded = Array.from(svg.querySelectorAll('text'));
			svg.querySelectorAll<SVGGeometryElement>(SHAPES).forEach(el => {
				const cs = getComputedStyle(el);
				// Dashed lines would lose their dashes; they fade in with the labels instead.
				if (cs.stroke === 'none' || cs.strokeDasharray !== 'none') {
					faded.push(el);
					return;
				}
				const len = el.getTotalLength?.() ?? 0;
				if (!len) return;
				el.style.transition = 'none';
				el.style.strokeDasharray = `${len} ${len}`;
				el.style.strokeDashoffset = `${len}`;
				drawn.push(el);
			});
			faded.forEach(el => el.setAttribute('data-fade', ''));
			svg.classList.add('draw');
			state = 'armed';
		};
		const draw = () => {
			void svg.getBoundingClientRect();
			const step = Math.min(24, 420 / Math.max(1, drawn.length));
			drawn.forEach((el, i) => {
				el.style.transition = `stroke-dashoffset 620ms var(--ease-out) ${Math.round(i * step)}ms`;
				el.style.strokeDashoffset = '0';
			});
			svg.classList.add('go');
			state = 'done';
			timer = window.setTimeout(clean, 1400);
		};
		const clean = () => {
			drawn.forEach(el => {
				el.style.removeProperty('transition');
				el.style.removeProperty('stroke-dasharray');
				el.style.removeProperty('stroke-dashoffset');
			});
			faded.forEach(el => el.removeAttribute('data-fade'));
			svg.classList.remove('draw', 'go');
		};

		const io = new IntersectionObserver(
			([e]) => {
				const wasFirst = first;
				first = false;
				if (!e.isIntersecting || state === 'done') return;
				if (wasFirst && state === 'idle') {
					state = 'done'; // already on screen when the page loaded
					io.disconnect();
					return;
				}
				if (state === 'idle') arm();
				if (e.intersectionRatio >= 0.25) {
					draw();
					io.disconnect();
				}
			},
			{ threshold: [0, 0.25] }
		);
		io.observe(svg);
		return () => {
			io.disconnect();
			clearTimeout(timer);
			if (state !== 'idle') clean();
		};
	}, []);

	return (
		<svg
			ref={ref}
			viewBox={d.viewBox}
			role="img"
			aria-labelledby={d.titleId}
			dangerouslySetInnerHTML={{ __html: d.inner }}
		/>
	);
}
