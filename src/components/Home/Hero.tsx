import Image from 'next/image';
import { hero } from '@/data/home';
import { profile, socials, hasResume, RESUME_PATH } from '@/data/site';
import { BLOB_PATH, RINGS, TOPO_INNER, TOPO_VIEWBOX } from './art';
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
						<div>
							<p className="n">{profile.name}</p>
							<p className="s">{hero.credential}</p>
						</div>
					</div>
					<h1>{profile.tagline}</h1>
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
					<svg
						className="rings"
						viewBox="-0.25 -0.25 1.5 1.5"
						aria-hidden="true"
						preserveAspectRatio="none"
					>
						{RINGS.map(r => (
							<path
								key={r.opacity}
								d={r.d}
								vectorEffect="non-scaling-stroke"
								style={{ opacity: r.opacity }}
							/>
						))}
					</svg>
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
