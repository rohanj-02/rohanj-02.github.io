import React from 'react';

interface SectionProps {
	children?: React.ReactNode;
	title?: string;
	id: string;
	inverted?: boolean;
	className?: string;
}

export default function Section({
	children,
	title = '',
	id,
	inverted = false,
	className = 'max-w-4xl flex flex-col sm:flex-row',
}: SectionProps) {
	const sectionClassNames = `${
		inverted ? 'bg-secondary text-primary' : 'bg-primary text-secondary'
	} flex flex-col items-center justify-center px-5 pt-10 flex-1`;
	return (
		<section
			id={id || undefined}
			style={{ scrollMarginTop: '5rem' }}
			className={sectionClassNames}
		>
			{title && (
				<div className="mx-4 mt-12 mb-8 p-4">
					<h2 className="font-semibold text-4xl text-center">{title}</h2>
				</div>
			)}
			<div className={`${className} w-full mx-4 px-4 mb-16 pb-5`}>
				{children}
			</div>
		</section>
	);
}
