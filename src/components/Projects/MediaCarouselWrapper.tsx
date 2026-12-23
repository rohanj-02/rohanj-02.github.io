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
	const [placeholderHeight, setPlaceholderHeight] = useState<number | null>(
		null
	);
	const [slideState, setSlideState] = useState<{
		slug: string;
		page: number;
		direction: number;
	}>({ slug, page: 0, direction: 0 });
	const [gifPauseState, setGifPauseState] = useState<{
		slug: string;
		pausedByPath: Record<string, boolean>;
	}>({ slug, pausedByPath: {} });
	const inlineContainerRef = useRef<HTMLDivElement>(null);
	const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
	const wasOpenRef = useRef(false);

	const page = slideState.slug === slug ? slideState.page : 0;
	const direction = slideState.slug === slug ? slideState.direction : 0;
	const pausedByPath =
		gifPauseState.slug === slug ? gifPauseState.pausedByPath : {};

	const handleOpenChange = useCallback((nextOpen: boolean) => {
		if (nextOpen) {
			const measuredHeight = inlineContainerRef.current?.offsetHeight ?? 0;
			setPlaceholderHeight(measuredHeight > 0 ? measuredHeight : null);
		} else {
			setPlaceholderHeight(null);
		}
		setOpen(nextOpen);
	}, []);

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

	const handleToggleGifPause = useCallback(
		(filePath: string, nextPaused: boolean) => {
			setGifPauseState(prev => {
				const currentMap = prev.slug === slug ? prev.pausedByPath : {};
				return {
					slug,
					pausedByPath: {
						...currentMap,
						[filePath]: nextPaused,
					},
				};
			});
		},
		[slug]
	);

	return (
		<>
			{open ? (
				<>
					<div
						className="min-h-64"
						style={
							placeholderHeight
								? { height: `${placeholderHeight}px` }
								: undefined
						}
						aria-hidden="true"
					/>
					<Modal
						open={open}
						setOpen={handleOpenChange}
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
							pausedByPath={pausedByPath}
							onToggleGifPause={handleToggleGifPause}
						/>
					</Modal>
				</>
			) : (
				<div ref={inlineContainerRef}>
					<MediaCarousel
						style={{ aspectRatio: '16 / 10' }}
						objectFit="cover"
						showFullScreenButton={true}
						setOpen={handleOpenChange}
						fullscreenButtonRef={fullscreenButtonRef}
						media={media}
						slug={slug}
						projectName={projectName}
						mediaMeta={mediaMeta}
						page={page}
						direction={direction}
						paginate={paginate}
						pausedByPath={pausedByPath}
						onToggleGifPause={handleToggleGifPause}
					/>
				</div>
			)}
		</>
	);
}

export default MediaCarouselWrapper;
