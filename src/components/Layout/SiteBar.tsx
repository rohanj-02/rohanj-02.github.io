import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/site';

const ITEMS = [
	{ id: 'work', label: 'Work' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'contact', label: 'Contact' },
];

/** Sticky top bar with the RJ monogram. On the home page it highlights the section in view. */
export default function SiteBar() {
	const { pathname } = useRouter();
	const isHome = pathname === '/';
	const [current, setCurrent] = useState<string | null>(null);
	const linksRef = useRef<HTMLSpanElement>(null);
	const indRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		if (!isHome || !('IntersectionObserver' in window)) return;
		const io = new IntersectionObserver(
			entries => {
				entries.forEach(e => {
					if (e.isIntersecting) setCurrent(e.target.id);
				});
			},
			{ rootMargin: '-40% 0px -55% 0px' }
		);
		ITEMS.forEach(({ id }) => {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		});
		// The contact band is short, so it never reaches the observer's band: mark it at the bottom.
		const atBottom = () => {
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4
			)
				setCurrent('contact');
		};
		window.addEventListener('scroll', atBottom, { passive: true });
		return () => {
			io.disconnect();
			window.removeEventListener('scroll', atBottom);
		};
	}, [isHome]);

	// One underline that slides to the section in view instead of jumping between links.
	useEffect(() => {
		const links = linksRef.current;
		const ind = indRef.current;
		if (!links || !ind) return;
		const place = () => {
			const a = links.querySelector<HTMLElement>('a[aria-current]');
			if (!a) {
				ind.removeAttribute('data-on');
				return;
			}
			const to = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth})`;
			if (!ind.hasAttribute('data-on')) {
				// Appear in place rather than sliding in from the left edge.
				ind.style.transition = 'none';
				ind.style.transform = to;
				void ind.offsetWidth;
				ind.style.transition = '';
				ind.setAttribute('data-on', '');
			} else {
				ind.style.transform = to;
			}
		};
		place();
		const ro = new ResizeObserver(place);
		ro.observe(links);
		return () => ro.disconnect();
	}, [current]);

	const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

	return (
		<>
			<a className="skip" href={isHome ? '#work' : '#content'}>
				{isHome ? 'Skip to work' : 'Skip to content'}
			</a>
			<div className="bar">
				<div className="wrap">
					<nav className="top" aria-label="Main">
						<Link
							href={isHome ? '#top' : '/'}
							aria-label={`${profile.name}, home`}
						>
							<Image
								className="rj"
								src="/images/rj-logo.svg"
								alt=""
								width={34}
								height={34}
								unoptimized
								priority
							/>
							<strong>{profile.name}</strong>
						</Link>
						<span className="r" ref={linksRef}>
							{ITEMS.map(({ id, label }) => (
								<a
									key={id}
									href={href(id)}
									aria-current={isHome && current === id ? 'true' : undefined}
								>
									{label}
								</a>
							))}
							<span className="ind" aria-hidden="true" ref={indRef} />
						</span>
					</nav>
				</div>
				<span className="progress" aria-hidden="true" />
			</div>
		</>
	);
}
