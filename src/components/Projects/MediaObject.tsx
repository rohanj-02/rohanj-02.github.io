import {
	isImagePath,
	isGifPath,
	isVideoPath,
	isDocsPath,
} from '@/lib/validation';
import { MediaMeta } from '@/types/project';
import { MotionProps, motion, useReducedMotion } from 'motion/react';
import React, { useCallback, useEffect, useRef, useState } from 'react';

interface Props {
	mediaProps: MotionProps;
	filePath: string;
	objectFit: string;
	alt: string;
	projectName: string;
	slideIndex: number;
	meta?: MediaMeta;
	gifPaused?: boolean;
	onToggleGifPause: (filePath: string, nextPaused: boolean) => void;
}

function AnimatedGif({
	filePath,
	poster,
	alt,
	className,
	mediaProps,
	loading,
	fetchPriority,
	width,
	height,
	gifPaused,
	onToggleGifPause,
}: {
	filePath: string;
	poster?: string;
	alt: string;
	className: string;
	mediaProps: MotionProps;
	loading: 'eager' | 'lazy';
	fetchPriority?: 'high' | 'low' | 'auto';
	width?: number;
	height?: number;
	gifPaused?: boolean;
	onToggleGifPause: (filePath: string, nextPaused: boolean) => void;
}) {
	const prefersReducedMotion = useReducedMotion();
	const [capturedSrc, setCapturedSrc] = useState<string | null>(null);
	const imgRef = useRef<HTMLImageElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);

	const isPaused = gifPaused ?? Boolean(prefersReducedMotion);
	const frameCaptured = capturedSrc === filePath;

	const captureFirstFrame = useCallback(() => {
		if (poster) return;
		const img = imgRef.current;
		const canvas = canvasRef.current;
		if (!img || !canvas || img.naturalWidth === 0 || img.naturalHeight === 0) {
			return;
		}
		canvas.width = img.naturalWidth;
		canvas.height = img.naturalHeight;
		const ctx = canvas.getContext('2d');
		if (ctx) {
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			setCapturedSrc(filePath);
		}
	}, [filePath, poster]);

	useEffect(() => {
		if (poster) return;
		const img = imgRef.current;
		if (!img || !img.complete || img.naturalWidth === 0) return;
		const id = window.requestAnimationFrame(captureFirstFrame);
		return () => window.cancelAnimationFrame(id);
	}, [captureFirstFrame, poster]);

	const showStaticCanvas = !poster && isPaused && frameCaptured;

	return (
		<motion.div
			{...mediaProps}
			className="relative w-full h-full min-h-0 flex items-center justify-center"
		>
			{poster ? (
				<img
					src={isPaused ? poster : filePath}
					alt={alt}
					loading={loading}
					fetchPriority={fetchPriority}
					width={width}
					height={height}
					className={className}
				/>
			) : (
				<>
					{!showStaticCanvas && (
						<img
							ref={imgRef}
							src={filePath}
							alt={alt}
							loading={loading}
							fetchPriority={fetchPriority}
							width={width}
							height={height}
							onLoad={captureFirstFrame}
							className={isPaused ? `${className} opacity-0` : className}
						/>
					)}
					<canvas
						ref={canvasRef}
						role={showStaticCanvas ? 'img' : undefined}
						aria-label={showStaticCanvas ? alt : undefined}
						aria-hidden={!showStaticCanvas || undefined}
						className={showStaticCanvas ? className : 'hidden'}
					/>
				</>
			)}
			<button
				type="button"
				onClick={() => onToggleGifPause(filePath, !isPaused)}
				className="absolute bottom-3 left-3 z-10 min-h-[44px] min-w-[44px] rounded-md border border-primary/25 bg-secondary/95 text-primary px-4 py-2 text-xs font-semibold hover:bg-secondary cursor-pointer"
			>
				{isPaused ? 'Play animation' : 'Pause animation'}
			</button>
		</motion.div>
	);
}

export default function MediaObject({
	mediaProps,
	filePath,
	objectFit,
	alt,
	projectName,
	slideIndex,
	meta,
	gifPaused,
	onToggleGifPause,
}: Props) {
	const isHeroSlide = slideIndex === 0;
	const loading: 'eager' | 'lazy' = isHeroSlide ? 'eager' : 'lazy';
	const fetchPriority: 'high' | undefined = isHeroSlide ? 'high' : undefined;
	const className = `${
		objectFit === 'cover' ? 'object-cover' : 'object-contain'
	} w-full h-full min-h-0`;
	const videoLabel =
		meta?.label || meta?.alt || `${projectName} video ${slideIndex + 1}`;
	const {
		drag: _drag,
		dragConstraints: _dragConstraints,
		dragElastic: _dragElastic,
		onDragEnd: _onDragEnd,
		...videoMotionProps
	} = mediaProps;
	void _drag;
	void _dragConstraints;
	void _dragElastic;
	void _onDragEnd;

	return (
		<div className="h-full w-full min-h-0 flex flex-col">
			{isGifPath(filePath) ? (
				<AnimatedGif
					filePath={filePath}
					poster={meta?.poster}
					alt={alt}
					className={className}
					mediaProps={mediaProps}
					loading={loading}
					fetchPriority={fetchPriority}
					width={meta?.width}
					height={meta?.height}
					gifPaused={gifPaused}
					onToggleGifPause={onToggleGifPause}
				/>
			) : isImagePath(filePath) ? (
				<motion.img
					{...mediaProps}
					src={filePath}
					alt={alt}
					loading={loading}
					fetchPriority={fetchPriority}
					width={meta?.width}
					height={meta?.height}
					className={className}
				/>
			) : isVideoPath(filePath) ? (
				<div className="flex flex-col w-full h-full min-h-64">
					<motion.video
						{...videoMotionProps}
						src={filePath}
						aria-label={videoLabel}
						controls
						preload="metadata"
						className={`${className} flex-1 min-h-0`}
					/>
					{meta?.description && (
						<details className="mt-3 rounded-md border border-secondary/20 bg-primary text-secondary text-sm">
							<summary className="cursor-pointer select-none px-4 py-2.5 font-semibold hover:bg-hoverCol rounded-md">
								Video description
							</summary>
							<div className="px-4 pb-3 pt-1 max-h-40 overflow-y-auto leading-relaxed border-t border-secondary/10">
								{meta.description}
							</div>
						</details>
					)}
				</div>
			) : isDocsPath(filePath) ? (
				<motion.div
					{...mediaProps}
					className={`${className} dark flex flex-col items-center justify-center p-8 text-center`}
				>
					<h2 className="doc-preview-title text-2xl font-semibold mb-4 text-primary">
						Document Preview
					</h2>
					<p className="mb-6 text-primary">
						This document needs to be opened externally to view its contents.
					</p>
					<div className="flex flex-wrap justify-center gap-4">
						<motion.a
							href={filePath}
							download
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="inline-flex items-center justify-center min-h-[44px] bg-[var(--metal)] px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
							style={{ color: 'var(--on-metal, var(--ink))' }}
						>
							Download
						</motion.a>
						<motion.a
							href={filePath}
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="inline-flex items-center justify-center min-h-[44px] bg-primary px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
							style={{ color: 'var(--ink)' }}
						>
							Open in New Tab
						</motion.a>
					</div>
				</motion.div>
			) : (
				<p></p>
			)}
		</div>
	);
}
