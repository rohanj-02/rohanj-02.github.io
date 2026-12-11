import React from 'react';
import Link from 'next/link';
import SocialLinks from './SocialLinks';
import { profile, hasResume, RESUME_PATH } from '@/data/site';

export default function Hero() {
	return (
		<header className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 pt-28 pb-16 text-left overflow-hidden">
			<div className="z-10 max-w-3xl">
				<p className="text-lg text-muted mb-3">Hi, I&apos;m</p>
				<h1 className="text-5xl sm:text-6xl font-semibold">
					<span className="text-accent">{profile.name}</span>
				</h1>
				<p className="text-2xl sm:text-3xl mt-6 leading-snug">
					{profile.tagline}
				</p>
				<p className="text-lg mt-5 text-muted max-w-2xl">{profile.subline}</p>
				<div className="flex flex-wrap gap-3 mt-8">
					<Link
						href="/#projects"
						className="px-5 py-3 rounded-lg bg-accent-fill text-white font-medium hover:bg-accent-fill/90 transition"
					>
						See my work
					</Link>
					{hasResume && (
						<a
							href={RESUME_PATH}
							className="px-5 py-3 rounded-lg border border-current font-medium hover:text-accent transition"
						>
							Résumé (PDF)
						</a>
					)}
				</div>
				<div className="-ml-2 mt-6">
					<SocialLinks />
				</div>
			</div>
			<div
				className="absolute top-0 left-0 pointer-events-none"
				aria-hidden="true"
			>
				<svg
					viewBox="0 0 200 200"
					xmlns="http://www.w3.org/2000/svg"
					className="w-[480px] max-w-[90vw]"
				>
					<path
						d="M19.5,-26.4C27.7,-20.8,38.6,-18.4,46,-11.3C53.4,-4.1,57.3,7.9,58.6,23.7C59.8,39.5,58.5,59.1,48.3,62.7C38.1,66.2,19,53.9,2.4,50.5C-14.2,47.2,-28.4,52.9,-38.4,49.2C-48.4,45.6,-54.1,32.5,-62.5,17.7C-70.8,2.9,-81.7,-13.6,-75.9,-22.5C-70.1,-31.5,-47.5,-32.9,-32,-36.1C-16.6,-39.3,-8.3,-44.4,-1.3,-42.5C5.6,-40.7,11.2,-31.9,19.5,-26.4Z"
						fill="var(--c-secondary)"
						className="opacity-10"
						transform="translate(-10 -10)"
					/>
				</svg>
			</div>
			<div
				className="absolute bottom-0 right-0 pointer-events-none"
				aria-hidden="true"
			>
				<svg
					viewBox="0 0 200 200"
					xmlns="http://www.w3.org/2000/svg"
					className="w-[480px] max-w-[90vw]"
				>
					<path
						fill="var(--c-secondary)"
						className="opacity-10"
						transform="translate(200 200)"
						d="M36.1,-44.6C45,-43.1,49.4,-30.3,54.6,-17.1C59.9,-3.8,66.1,9.8,64,22.2C62,34.7,51.7,45.8,39.7,46.3C27.6,46.8,13.8,36.7,3.7,31.6C-6.4,26.5,-12.8,26.5,-21,24.7C-29.1,22.9,-38.9,19.4,-46.3,11.5C-53.7,3.7,-58.5,-8.5,-57.9,-21.3C-57.2,-34.2,-50.9,-47.9,-40.4,-48.8C-29.8,-49.8,-14.9,-38,-0.7,-37.1C13.6,-36.2,27.1,-46.1,36.1,-44.6Z"
					/>
				</svg>
			</div>
		</header>
	);
}
