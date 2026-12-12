import { experience } from '@/data/site';
import { experienceSection } from '@/data/home';

const dates = (d: string) => d.replace(' – ', ' to ').replace('present', 'now');

export default function ExperienceLedger() {
	return (
		<section className="paper" id="experience" aria-labelledby="exp-h">
			<div className="page">
				<div className="head">
					<h2 id="exp-h">{experienceSection.title}</h2>
					<p>{experienceSection.intro}</p>
				</div>
				<ol className="ledger exp">
					{experience.map(role => {
						const points = role.points.filter(p => !p.startsWith('TODO'));
						return (
							<li key={`${role.org}-${role.title}`}>
								<div className="c-when">
									<span className="d">{dates(role.dates)}</span>
								</div>
								<div className="c-what">
									<h3>{role.org}</h3>
									<p className="role">{role.title}</p>
								</div>
								<div className="c-show">
									{points.length > 0 && (
										<ul>
											{points.map(p => (
												<li key={p}>{p}</li>
											))}
										</ul>
									)}
								</div>
							</li>
						);
					})}
				</ol>
				<p className="tools">{experienceSection.tools}</p>
			</div>
		</section>
	);
}
