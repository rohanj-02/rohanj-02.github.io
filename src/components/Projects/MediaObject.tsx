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
}

function AnimatedGif({
	filePath,
	alt,
	className,
	mediaProps,
}: {
	filePath: string;
	alt: string;
	className: string;
	mediaProps: MotionProps;
}) {
	const prefersReducedMotion = useReducedMotion();
	const [userPaused, setUserPaused] = useState<boolean | null>(null);
	const [capturedSrc, setCapturedSrc] = useState<string | null>(null);
	const imgRef = useRef<HTMLImageElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);

	const isPaused = userPaused ?? Boolean(prefersReducedMotion);
	const frameCaptured = capturedSrc === filePath;

	const captureFirstFrame = useCallback(() => {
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
	}, [filePath]);

	useEffect(() => {
		const img = imgRef.current;
		if (!img || !img.complete || img.naturalWidth === 0) return;
		const id = window.requestAnimationFrame(captureFirstFrame);
		return () => window.cancelAnimationFrame(id);
	}, [captureFirstFrame]);

	const showStaticCanvas = isPaused && frameCaptured;

	return (
		<motion.div
			{...mediaProps}
			className="relative w-full min-h-64 h-full flex items-center justify-center"
		>
			<img
				ref={imgRef}
				src={filePath}
				alt={alt}
				loading="lazy"
				onLoad={captureFirstFrame}
				className={
					showStaticCanvas
						? 'sr-only'
						: isPaused
							? `${className} opacity-0`
							: className
				}
			/>
			<canvas
				ref={canvasRef}
				role="img"
				aria-label={alt}
				className={showStaticCanvas ? className : 'hidden'}
			/>
			<button
				type="button"
				onClick={() => setUserPaused(!isPaused)}
				aria-pressed={isPaused}
				aria-label={
					isPaused ? `Play animation: ${alt}` : `Pause animation: ${alt}`
				}
				className="absolute bottom-3 left-3 z-10 rounded-md bg-secondary/90 text-primary px-3 py-1.5 text-xs font-semibold shadow-md hover:bg-secondary cursor-pointer"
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
}: Props) {
	const className = `${
		objectFit === 'cover' ? 'object-cover' : 'object-contain'
	} w-full min-h-64 h-full`;
	const videoLabel =
		meta?.label || meta?.alt || `${projectName} video ${slideIndex + 1}`;

	return (
		<div className="min-h-64 h-full w-full flex flex-col">
			{isGifPath(filePath) ? (
				<AnimatedGif
					filePath={filePath}
					alt={alt}
					className={className}
					mediaProps={mediaProps}
				/>
			) : isImagePath(filePath) ? (
				<motion.img
					{...mediaProps}
					src={filePath}
					alt={alt}
					loading="lazy"
					className={className}
				/>
			) : isVideoPath(filePath) ? (
				<div className="flex flex-col w-full h-full min-h-64">
					<motion.video
						{...mediaProps}
						src={filePath}
						aria-label={videoLabel}
						controls
						preload="metadata"
						className={`${className} flex-1 min-h-0`}
					>
						{meta?.tracks?.map(track => (
							<track
								key={`${track.kind}-${track.src}`}
								kind={track.kind}
								src={track.src}
								srcLang={track.srcLang}
								label={track.label}
								default={track.default}
							/>
						))}
					</motion.video>
					{meta?.transcript && (
						<details className="mt-3 rounded-md border border-secondary/20 bg-primary text-secondary text-sm">
							<summary className="cursor-pointer select-none px-4 py-2.5 font-semibold hover:bg-hoverCol rounded-md">
								Video transcript &amp; description
							</summary>
							<div className="px-4 pb-3 pt-1 max-h-40 overflow-y-auto leading-relaxed border-t border-secondary/10">
								{meta.transcript}
							</div>
						</details>
					)}
				</div>
			) : isDocsPath(filePath) ? (
				<motion.div
					{...mediaProps}
					className={`${className} bg-secondary flex flex-col items-center justify-center p-8 text-center`}
				>
					<h2 className="text-2xl font-semibold mb-4 text-primary">
						Document Preview
					</h2>
					<p className="mb-6 text-primary">
						This document needs to be opened externally to view its contents.
					</p>
					<div className="flex gap-4">
						<motion.a
							href={filePath}
							download
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="bg-accent-fill text-white px-6 py-2 rounded-lg hover:bg-accent-fill/90 transition-colors"
						>
							Download
						</motion.a>
						<motion.a
							href={filePath}
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="bg-primary text-accent px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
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
