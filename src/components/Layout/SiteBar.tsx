import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { profile } from '@/data/site';

const SECTION_IDS = ['work', 'experience', 'contact'] as const;

/** Sticky green bar. On the home page it highlights the section in view. */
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
		return () => io.disconnect();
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
								className="nav-exp"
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
