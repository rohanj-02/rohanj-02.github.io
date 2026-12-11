import React from 'react';
import { SiGithub, SiGooglescholar } from 'react-icons/si';
import { FaLinkedin as SiLinkedin } from 'react-icons/fa';
import { GrMail } from 'react-icons/gr';
import SocialBadge from './SocialBadge';
import { socials, SocialLink } from '@/data/site';

const ICONS: Record<
	SocialLink['kind'],
	React.ComponentType<{ style?: React.CSSProperties }>
> = {
	linkedin: SiLinkedin,
	github: SiGithub,
	email: GrMail,
	scholar: SiGooglescholar,
};

export default function SocialLinks() {
	const iconStyle = { fontSize: 28 };
	return (
		<div className="flex">
			{socials.map(elem => {
				const Icon = ICONS[elem.kind];
				return (
					<SocialBadge
						key={elem.kind}
						link={elem.href}
						icon={<Icon style={iconStyle} />}
						iconName={elem.name}
					/>
				);
			})}
		</div>
	);
}
