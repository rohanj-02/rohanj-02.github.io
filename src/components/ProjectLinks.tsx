import React from 'react';
import { SiGithub } from 'react-icons/si';
import { BiGlobe, BiLogoLinkedin } from 'react-icons/bi';
import SocialBadge from './SocialBadge';

type Props = {
	link?: string;
	linkedin?: string;
	website?: string;
	github?: string;
};

function ProjectLinks(props: Props) {
	const { link, linkedin, website, github } = props;
	const iconStyle = { fontSize: 28 };
	if (!link && !linkedin && !github && !website) {
		return <></>;
	}

	const websiteLink = website || link || '';
	const githubLink = github || link || '';

	return (
		<div>
			{/* <h3 className="text-2xl font-semibold">Important Links</h3> */}
			{/* <hr className="h-0.5 my-2 bg-accent border-none" /> */}
			<div className="flex flex-wrap items-center justify-center">
				{linkedin && (
					<SocialBadge
						iconName="LinkedIn"
						link={linkedin}
						icon={<BiLogoLinkedin style={iconStyle} />}
					/>
				)}
				{(website || link) && (
					<SocialBadge
						link={websiteLink}
						icon={<BiGlobe style={iconStyle} />}
						iconName="Website"
					/>
				)}
				{github && (
					<SocialBadge
						iconName="GitHub"
						link={githubLink}
						icon={<SiGithub style={iconStyle} />}
					/>
				)}
			</div>
		</div>
	);
}

export default ProjectLinks;
