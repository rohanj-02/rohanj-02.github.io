import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { profile } from '@/data/site';

const SECTION_IDS = ['work', 'experience', 'contact'] as const;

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
		SECTION_IDS.forEach(id => {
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

	const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
	const isProjectsIndex = pathname === '/projects' || pathname === '/projects/';
	const isProjectDetail = pathname.startsWith('/projects/');
	const projectsAriaCurrent = isProjectsIndex
		? 'page'
		: isProjectDetail
			? 'true'
			: undefined;

	return (
		<>
			<a className="skip" href={isHome ? '#work' : '#main-content'}>
				{isHome ? 'Skip to work' : 'Skip to main content'}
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
							<a
								href={href('work')}
								aria-current={isHome && current === 'work' ? 'true' : undefined}
							>
								Work
							</a>
							<Link href="/projects" aria-current={projectsAriaCurrent}>
								Projects
							</Link>
							<a
								href={href('experience')}
								aria-current={
									isHome && current === 'experience' ? 'true' : undefined
								}
							>
								Experience
							</a>
							<a
								href={href('contact')}
								aria-current={
									isHome && current === 'contact' ? 'true' : undefined
								}
							>
								Contact
							</a>
						</span>
					</nav>
				</div>
			</div>
		</>
	);
}
