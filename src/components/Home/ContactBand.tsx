import { contactSection } from '@/data/home';
import { profile, socials, hasResume, RESUME_PATH } from '@/data/site';
import CopyButton from './CopyButton';

const profileLinks = socials.filter(
	s => s.kind !== 'email' && /^https?:\/\//i.test(s.href)
);

export default function ContactBand() {
	return (
		<section className="contact dark" id="contact" aria-labelledby="c-h">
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
					{profileLinks.map(social => (
						<a key={social.kind} href={social.href}>
							{social.name}
						</a>
					))}
					{hasResume && <a href={RESUME_PATH}>Résumé (PDF)</a>}
				</div>
				<p className="aside">{contactSection.offClock}</p>
			</div>
		</section>
	);
}
