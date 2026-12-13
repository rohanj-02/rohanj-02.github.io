import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Props {
	children: React.ReactNode;
	open: boolean;
	setOpen: (param: boolean) => void;
	title?: string;
}

const FOCUSABLE_SELECTOR = [
	'button:not([disabled])',
	'[href]',
	'input:not([disabled])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'summary',
	'video[controls]',
	'[tabindex]:not([tabindex="-1"])',
].join(', ');

export default function Modal({
	open,
	setOpen,
	title = 'Fullscreen media viewer',
	children,
}: Props) {
	const panelRef = useRef<HTMLDivElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		closeButtonRef.current?.focus();
	}, [open]);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent): void => {
			if (e.key === 'Escape') {
				e.preventDefault();
				setOpen(false);
				return;
			}

			if (e.key === 'Tab' && panelRef.current) {
				const focusables = Array.from(
					panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
				).filter(el => el.offsetParent !== null);

				if (focusables.length === 0) {
					e.preventDefault();
					return;
				}

				const first = focusables[0];
				const last = focusables[focusables.length - 1];
				const active = document.activeElement as HTMLElement | null;

				if (e.shiftKey) {
					if (
						!active ||
						active === first ||
						!panelRef.current.contains(active)
					) {
						e.preventDefault();
						last.focus();
					}
				} else if (
					!active ||
					active === last ||
					!panelRef.current.contains(active)
				) {
					e.preventDefault();
					first.focus();
				}
			}
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [open, setOpen]);

	return (
		<motion.div
			className={`fixed z-1000 inset-0 overflow-y-auto text-secondary ${
				open ? 'block' : 'hidden'
			}`}
			initial="hidden"
			variants={{
				hidden: {
					opacity: 0,
				},
				visible: {
					opacity: 1,
					transition: { delay: 0.1, duration: 0.4 },
				},
			}}
			animate={open ? 'visible' : 'hidden'}
			aria-labelledby="modal-title"
			role="dialog"
			aria-modal="true"
		>
			<motion.div
				className={`items-end justify-center min-h-screen text-center p-0 ${
					open ? 'block' : 'hidden'
				}`}
			>
				<div
					onClick={() => setOpen(false)}
					className="fixed inset-0 bg-gray-500/75 transition-opacity"
					aria-hidden="true"
				></div>
				<span className="inline-block align-middle h-screen" aria-hidden="true">
					&#8203;
				</span>

				<motion.div
					ref={panelRef}
					initial="hidden"
					variants={{
						hidden: {
							y: '5rem',
						},
						visible: {
							y: '0rem',
							transition: { duration: 0.2 },
						},
					}}
					animate={open ? 'visible' : 'hidden'}
					className="relative inline-block bg-primary rounded-lg text-left overflow-y-auto shadow-xl transform transition-all align-middle max-h-[85vh] w-4/5 p-8 md:p-12 lg:p-16"
					style={{ minHeight: '75vh' }}
				>
					<h2
						id="modal-title"
						className="text-lg font-semibold text-secondary mb-4 pr-12"
					>
						{title}
					</h2>
					<button
						ref={closeButtonRef}
						type="button"
						aria-label="Close fullscreen viewer"
						className="absolute top-4 right-4 p-2 rounded-md text-secondary opacity-85 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
						onClick={() => setOpen(false)}
					>
						<svg
							className="h-8 w-8 fill-current overflow-visible"
							aria-hidden="true"
							focusable="false"
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
						>
							<path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
						</svg>
					</button>
					{children}
				</motion.div>
			</motion.div>
		</motion.div>
	);
}
