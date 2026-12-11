import React from 'react';
import Section from '../Layout/Section';
import { profile } from '@/data/site';

export default function Contact() {
	const subject = 'Hello from your portfolio website';
	const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

	return (
		<Section
			title="Contact"
			id="contact-me"
			className="max-w-2xl flex flex-col items-center text-center"
		>
			<p className="text-xl mb-8">
				{profile.seeking} The fastest way to reach me is email.
			</p>
			<a
				href={mailtoUrl}
				className="inline-flex items-center gap-3 px-8 py-4 bg-accent-fill text-white rounded-lg hover:bg-accent-fill/90 transition text-lg font-medium"
			>
				Email me
			</a>
			<p className="mt-4 text-muted">{profile.email}</p>
		</Section>
	);
}
