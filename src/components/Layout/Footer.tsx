import React from 'react';
import { FaFilePdf } from 'react-icons/fa';
import { GrMail } from 'react-icons/gr';
import SocialLinks from '../Hero/SocialLinks';
import { profile, hasResume, RESUME_PATH } from '@/data/site';

export default function Footer() {
	const iconStyle = { fontSize: 20 };
	const items = [
		{
			icon: <GrMail style={iconStyle} />,
			text: profile.email,
			href: `mailto:${profile.email}`,
		},
		...(hasResume
			? [
					{
						icon: <FaFilePdf style={iconStyle} />,
						text: 'Résumé (PDF)',
						href: RESUME_PATH,
					},
				]
			: []),
	];

	return (
		<footer className="bg-primary text-secondary border-t border-muted/20 mt-10">
			<div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-8">
				<div className="space-y-2">
					{items.map(elem => (
						<a
							key={elem.href}
							href={elem.href}
							className="flex items-center gap-2 hover:text-accent transition"
						>
							{elem.icon}
							<span>{elem.text}</span>
						</a>
					))}
				</div>
				<div className="-ml-2">
					<SocialLinks />
				</div>
			</div>
			<p className="text-center text-sm text-muted pb-8">
				&copy; {profile.name} {new Date().getFullYear()} · Built with Next.js
			</p>
		</footer>
	);
}
