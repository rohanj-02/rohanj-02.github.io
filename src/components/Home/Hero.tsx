import Image from 'next/image';
import { hero } from '@/data/home';
import { profile, socials, hasResume, RESUME_PATH } from '@/data/site';
import { BLOB_PATH, TOPO_INNER, TOPO_VIEWBOX } from './art';
import { TrackFilter, filterLabel, countFor, TOTAL } from './tracks';

const linkedin = socials.find(s => s.kind === 'linkedin');
const github = socials.find(s => s.kind === 'github');

export default function Hero({ track }: { track: TrackFilter }) {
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
			<svg
				className="topo"
				aria-hidden="true"
				viewBox={TOPO_VIEWBOX}
				preserveAspectRatio="xMidYMid slice"
				dangerouslySetInnerHTML={{ __html: TOPO_INNER }}
			/>
			<div className="wrap">
				<div className="hcopy">
					<div className="id">
						<Image
							className="av"
							src="/images/rohan-face.jpg"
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
					<p className="proof">
						<b>{hero.findingLabel}</b>
						{hero.finding}{' '}
						<a href={hero.findingLink.href}>{hero.findingLink.label} &rarr;</a>
					</p>
					<div className="row">
						<a className="btn" href={`mailto:${profile.email}`}>
							Email me
						</a>
						{linkedin && <a href={linkedin.href}>LinkedIn</a>}
						{github && <a href={github.href}>GitHub</a>}
						{hasResume && <a href={RESUME_PATH}>Résumé (PDF)</a>}
						<p className="avail">{hero.availability}</p>
					</div>
					{track !== 'all' && (
						<p className="trackline">
							<a href="#work">
								{`Showing ${countFor(track)} ${filterLabel(track)} projects of ${TOTAL}. Jump to them`}
							</a>
						</p>
					)}
				</div>
				<figure className="portrait">
					<Image
						src="/images/rohan-portrait-crop.jpg"
						alt={profile.name}
						width={800}
						height={1000}
						sizes="(max-width: 860px) 0px, 380px"
						priority
					/>
				</figure>
			</div>
		</header>
	);
}
