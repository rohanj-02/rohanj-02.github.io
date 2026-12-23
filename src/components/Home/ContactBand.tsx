import { contactSection } from '@/data/home';
import { profile, socials, hasResume, RESUME_PATH } from '@/data/site';
import CopyButton from './CopyButton';

const linkedin = socials.find(s => s.kind === 'linkedin');
const github = socials.find(s => s.kind === 'github');

export default function ContactBand() {
	return (
		<section className="contact dark" id="contact" aria-labelledby="c-h">
			{/* Preserve legacy #contact-me outreach links */}
			<span id="contact-me" className="contact-anchor" aria-hidden="true" />
			<div className="wrap">
				<h2 id="c-h">{contactSection.title}</h2>
				<p>
					Email me at{' '}
					<a className="em" href={`mailto:${profile.email}`}>
						{profile.email}
					</a>
				</p>
				<div className="row">
					<CopyButton text={profile.email} />
					{linkedin && <a href={linkedin.href}>LinkedIn</a>}
					{github && <a href={github.href}>GitHub</a>}
					{hasResume && <a href={RESUME_PATH}>Résumé (PDF)</a>}
				</div>
				<p className="aside">{contactSection.offClock}</p>
			</div>
		</section>
	);
}
