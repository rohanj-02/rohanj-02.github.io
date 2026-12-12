import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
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
		return () => io.disconnect();
	}, [isHome]);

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
						<span className="r">
							{ITEMS.map(({ id, label }) => (
								<a
									key={id}
									href={href(id)}
									aria-current={isHome && current === id ? 'true' : undefined}
								>
									{label}
								</a>
							))}
						</span>
					</nav>
				</div>
			</div>
		</>
	);
}
