import React, { useEffect } from 'react';
import { AnimatePresence, MotionProps, PanInfo } from 'motion/react';
import styles from './MediaCarousel.module.css';
import {
	BsCaretRightFill,
	BsCaretLeftFill,
	BsFullscreen,
} from 'react-icons/bs';
import { MediaMeta } from '@/types/project';
import { isDocsPath, isVideoPath } from '@/lib/validation';
import MediaObject from './MediaObject';

type Props = {
	media: string[];
	slug: string;
	projectName: string;
	mediaMeta?: Record<string, MediaMeta>;
	page: number;
	direction: number;
	paginate: (newDirection: number) => void;
	style?: React.CSSProperties;
	objectFit: string;
	showFullScreenButton?: boolean;
	setOpen?: (arg0: boolean) => void;
	fullscreenButtonRef?: React.RefObject<HTMLButtonElement | null>;
	pausedByPath: Record<string, boolean>;
	onToggleGifPause: (filePath: string, nextPaused: boolean) => void;
};

const fadeInDistance = 200;
const variants = {
	enter: (direction: number) => {
		return {
			x: direction > 0 ? fadeInDistance : -fadeInDistance,
			opacity: 0,
		};
	},
	center: {
		x: 0,
		opacity: 1,
	},
	exit: (direction: number) => {
		return {
			x: direction < 0 ? fadeInDistance : -fadeInDistance,
			opacity: 0,
		};
	},
};

// Wraps an index into [min, max), e.g. for looping through slides.
const wrap = (min: number, max: number, v: number) => {
	const range = max - min;
	return ((((v - min) % range) + range) % range) + min;
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
	return Math.abs(offset) * velocity;
};

function MediaCarousel({
	media,
	slug,
	projectName,
	mediaMeta,
	page,
	direction,
	paginate,
	style = {},
	objectFit,
	showFullScreenButton = false,
	setOpen,
	fullscreenButtonRef,
	pausedByPath,
	onToggleGifPause,
}: Props) {
	const mediaIndex = wrap(0, media.length, page);
	const currentFilePath = media[mediaIndex];
	const currentMeta = mediaMeta?.[currentFilePath];
	const currentAlt =
		currentMeta?.alt || `${projectName || slug} screenshot ${mediaIndex + 1}`;
	const hasMultiple = media.length > 1;
	const isDocsSlide = isDocsPath(currentFilePath);
	const showVideoDescription =
		isVideoPath(currentFilePath) && Boolean(currentMeta?.description);
	const containerStyle: React.CSSProperties = { ...style };
	if (isDocsSlide) {
		delete containerStyle.aspectRatio;
	}

	const mediaProps = {
		key: page,
		custom: direction,
		variants: variants,
		initial: 'enter',
		animate: 'center',
		exit: 'exit',
		transition: {
			x: { type: 'spring', stiffness: 300, damping: 30 },
			opacity: { duration: 0.4 },
		},
		drag: hasMultiple ? 'x' : false,
		dragConstraints: { left: 0, right: 0 },
		dragElastic: 1,
		onDragEnd: (
			_: MouseEvent | TouchEvent | PointerEvent,
			{ offset, velocity }: PanInfo
		) => {
			if (!hasMultiple) return;
			const swipe = swipePower(offset.x, velocity.x);

			if (swipe < -swipeConfidenceThreshold) {
				paginate(1);
			} else if (swipe > swipeConfidenceThreshold) {
				paginate(-1);
			}
		},
	};

	useEffect(() => {
		if (media.length <= 1) return;

		const handleArrowKeys = (e: KeyboardEvent): void => {
			const target = e.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === 'INPUT' ||
					target.tagName === 'TEXTAREA' ||
					target.tagName === 'SELECT' ||
					target.tagName === 'VIDEO' ||
					target.tagName === 'AUDIO' ||
					Boolean(target.closest('video, audio')) ||
					target.isContentEditable)
			) {
				return;
			}
			if (e.key === 'ArrowRight') {
				paginate(1);
			}
			if (e.key === 'ArrowLeft') {
				paginate(-1);
			}
		};

		document.addEventListener('keydown', handleArrowKeys);
		return () => {
			document.removeEventListener('keydown', handleArrowKeys);
		};
	}, [paginate, media.length]);

	return (
		<div
			role="region"
			aria-roledescription="carousel"
			aria-label={`${projectName} media`}
		>
			<div className={styles['example-container']} style={containerStyle}>
				<AnimatePresence initial={false} custom={direction} mode="wait">
					<MediaObject
						key={page}
						objectFit={objectFit}
						filePath={currentFilePath}
						alt={currentAlt}
						projectName={projectName}
						slideIndex={mediaIndex}
						meta={currentMeta}
						mediaProps={mediaProps as unknown as MotionProps}
						gifPaused={pausedByPath[currentFilePath]}
						onToggleGifPause={onToggleGifPause}
					/>
				</AnimatePresence>
				{hasMultiple && (
					<>
						<button
							type="button"
							aria-label="Next slide"
							className={`${styles.next} bg-secondary text-primary w-10 h-10 rounded-full transition duration-200 shadow-lg hover:bg-primary hover:text-accent`}
							onClick={() => paginate(1)}
						>
							<BsCaretRightFill aria-hidden="true" focusable="false" />
						</button>
						<button
							type="button"
							aria-label="Previous slide"
							className={`${styles.prev} bg-secondary text-primary w-10 h-10 rounded-full transition duration-200 shadow-lg hover:bg-primary hover:text-accent`}
							onClick={() => paginate(-1)}
						>
							<BsCaretLeftFill aria-hidden="true" focusable="false" />
						</button>
					</>
				)}
				{showFullScreenButton && setOpen && (
					<button
						ref={fullscreenButtonRef}
						type="button"
						aria-label="Open fullscreen media viewer"
						className={`${styles.fullscreen} border border-primary/25 bg-secondary text-primary w-10 h-10 rounded-md transition duration-200 shadow-md hover:bg-primary hover:text-accent`}
						onClick={() => setOpen(true)}
					>
						<BsFullscreen
							aria-hidden="true"
							focusable="false"
							style={{ opacity: 1 }}
						/>
					</button>
				)}
			</div>
			{hasMultiple && (
				<div className="mt-2 flex items-center justify-center">
					<span
						aria-hidden="true"
						className="text-xs font-medium text-muted tabular-nums"
					>
						{mediaIndex + 1} / {media.length}
					</span>
					<span className="a11y-hidden" aria-live="polite" aria-atomic="true">
						Slide {mediaIndex + 1} of {media.length}
					</span>
				</div>
			)}
			{showVideoDescription && (
				<details
					key={currentFilePath}
					className="mt-3 rounded-md border border-secondary/20 bg-primary text-secondary text-sm"
				>
					<summary className="cursor-pointer select-none px-4 py-2.5 font-semibold hover:bg-hoverCol rounded-md">
						Video description
					</summary>
					<div className="px-4 pb-3 pt-1 max-h-40 overflow-y-auto leading-relaxed border-t border-secondary/10">
						{currentMeta?.description}
					</div>
				</details>
			)}
		</div>
	);
}

export default MediaCarousel;
