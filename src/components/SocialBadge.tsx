import React from 'react';

interface BadgeProps {
	link: string;
	iconName: string;
	icon: React.ReactNode;
}

export default function SocialBadge(props: BadgeProps) {
	const external = props.link.startsWith('http');
	return (
		<div className="m-2 rounded-full flex transition-transform duration-200 hover:-translate-y-1">
			<a
				href={props.link}
				target={external ? '_blank' : undefined}
				rel={external ? 'noreferrer' : undefined}
				className="p-2 text-center h-11 w-11 hover:text-accent transition duration-200"
			>
				<span className="a11y-hidden">{props.iconName}</span>
				{props.icon}
			</a>
		</div>
	);
}
