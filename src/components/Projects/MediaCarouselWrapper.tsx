import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MediaMeta } from '@/types/project';
import Modal from './Modal';
import MediaCarousel from './MediaCarousel';

type Props = {
	media: string[];
	slug: string;
	projectName: string;
	mediaMeta?: Record<string, MediaMeta>;
};

function MediaCarouselWrapper({ media, slug, projectName, mediaMeta }: Props) {
	const [open, setOpen] = useState(false);
	const [slideState, setSlideState] = useState<{
		slug: string;
		page: number;
		direction: number;
	}>({ slug, page: 0, direction: 0 });
	const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
	const wasOpenRef = useRef(false);

	const page = slideState.slug === slug ? slideState.page : 0;
	const direction = slideState.slug === slug ? slideState.direction : 0;

	useEffect(() => {
		if (wasOpenRef.current && !open) {
			fullscreenButtonRef.current?.focus();
		}
		wasOpenRef.current = open;
	}, [open]);

	const paginate = useCallback(
		(newDirection: number) => {
			setSlideState(prev => {
				const currentPage = prev.slug === slug ? prev.page : 0;
				return {
					slug,
					page: currentPage + newDirection,
					direction: newDirection,
				};
			});
		},
		[slug]
	);

	return (
		<>
			{open ? (
				<>
					<div className="min-h-64" aria-hidden="true" />
					<Modal
						open={open}
						setOpen={setOpen}
						title={`${projectName} media viewer`}
					>
						<MediaCarousel
							style={{ height: '60vh' }}
							objectFit="contain"
							showFullScreenButton={false}
							media={media}
							slug={slug}
							projectName={projectName}
							mediaMeta={mediaMeta}
							page={page}
							direction={direction}
							paginate={paginate}
						/>
					</Modal>
				</>
			) : (
				<MediaCarousel
					objectFit="cover"
					showFullScreenButton={true}
					setOpen={setOpen}
					fullscreenButtonRef={fullscreenButtonRef}
					media={media}
					slug={slug}
					projectName={projectName}
					mediaMeta={mediaMeta}
					page={page}
					direction={direction}
					paginate={paginate}
				/>
			)}
		</>
	);
}

export default MediaCarouselWrapper;
