import Image from 'next/image';
import { hero, ledger } from '@/data/home';
import { profile, socials, hasResume, RESUME_PATH } from '@/data/site';
import { BLOB_PATH, TOPO_INNER, TOPO_VIEWBOX } from './art';
import ContourField from './ContourField';

const linkedin = socials.find(s => s.kind === 'linkedin');
const github = socials.find(s => s.kind === 'github');
// The finding on the cover is the first entry of the ledger below, so it carries that entry's
// When and Where. Whichever row the finding links to supplies them.
const source = ledger.find(e => `#p-${e.key}` === hero.findingLink.href);

/*
 * The opening screen in two parts. On top, who: the greeting, the credential and the one
 * statement, with the portrait as the summit the contour lines are drawn around. Below a rule,
 * the record: the latest finding as the ledger's first row (same When column, result in the
 * serif), then the contact links and availability.
 */
export default function Hero() {
	return (
		<header className="hero dark" id="top">
			<svg
				width="0"
				height="0"
				aria-hidden="true"
				style={{ position: 'absolute' }}
			>
				<clipPath id="blob" clipPathUnits="objectBoundingBox">
					<path d={BLOB_PATH} />
				</clipPath>
			</svg>
			<ContourField />
			<div className="wrap">
				<div className="hcopy">
					<div className="id">
						<Image
							className="av"
							src="/images/rohan-face-v5.jpg"
							alt=""
							width={480}
							height={480}
							priority
						/>
					</div>
					<h1 className="hello">
						{hero.greeting} <span>{profile.name}!</span>
					</h1>
					<p className="cred">{hero.credential}</p>
					<p className="lead">{profile.tagline}</p>
				</div>
				{/* The contour rings are anchored to the portrait's frame, so they always ring the blob. */}
				<div className="pframe">
					<svg
						className="topo"
						aria-hidden="true"
						viewBox={TOPO_VIEWBOX}
						dangerouslySetInnerHTML={{ __html: TOPO_INNER }}
					/>
					<figure className="portrait">
						<Image
							src="/images/rohan-portrait-v7.jpg"
							alt={profile.name}
							width={800}
							height={1000}
							sizes="(max-width: 860px) 0px, 304px"
							priority
						/>
					</figure>
				</div>
				<div className="proof">
					<p className="p-when">
						<b>{hero.findingLabel}</b>
						{source && (
							<>
								<span className="d">{source.when}</span>
								<span>{source.where}</span>
							</>
						)}
					</p>
					<div className="p-found">
						<p className="found">{hero.finding}</p>
						<a href={hero.findingLink.href}>
							{hero.findingLink.label} <span className="arr">&rarr;</span>
						</a>
					</div>
				</div>
				<div className="row">
					<a className="btn" href={`mailto:${profile.email}`}>
						Email me
					</a>
					{linkedin && <a href={linkedin.href}>LinkedIn</a>}
					{github && <a href={github.href}>GitHub</a>}
					{hasResume && <a href={RESUME_PATH}>Résumé (PDF)</a>}
					<p className="avail">{hero.availability}</p>
				</div>
			</div>
		</header>
	);
}
