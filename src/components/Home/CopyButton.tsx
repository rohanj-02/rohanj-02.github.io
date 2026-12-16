import { useEffect, useRef, useState } from 'react';
import { TickIcon } from './icons';

function fallbackCopy(text: string): boolean {
	const activeElement = document.activeElement as HTMLElement | null;
	const textarea = document.createElement('textarea');
	textarea.value = text;
	textarea.setAttribute('readonly', '');
	textarea.style.position = 'fixed';
	textarea.style.top = '0';
	textarea.style.left = '-9999px';
	textarea.style.opacity = '0';
	textarea.style.pointerEvents = 'none';
	document.body.appendChild(textarea);

	try {
		textarea.focus({ preventScroll: true });
		textarea.select();
		textarea.setSelectionRange(0, text.length);
		return document.execCommand('copy');
	} catch {
		return false;
	} finally {
		textarea.remove();
		activeElement?.focus({ preventScroll: true });
	}
}

/** Copies the email address; announces the result through the page's live region. */
export default function CopyButton({ text }: { text: string }) {
	const [label, setLabel] = useState('Copy address');
	const resetTimerRef = useRef<number | null>(null);
	const announceFrameRef = useRef<number | null>(null);
	const mountedRef = useRef(true);

	const clearResetTimer = () => {
		if (resetTimerRef.current !== null) {
			window.clearTimeout(resetTimerRef.current);
			resetTimerRef.current = null;
		}
	};

	const clearAnnounceFrame = () => {
		if (announceFrameRef.current !== null) {
			window.cancelAnimationFrame(announceFrameRef.current);
			announceFrameRef.current = null;
		}
	};

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			clearResetTimer();
			clearAnnounceFrame();
		};
	}, []);

	const announce = (msg: string) => {
		clearAnnounceFrame();
		const live = document.getElementById('live');
		if (!live) return;
		live.textContent = '';
		announceFrameRef.current = window.requestAnimationFrame(() => {
			announceFrameRef.current = null;
			live.textContent = msg;
		});
	};

	const onSuccess = () => {
		if (!mountedRef.current) return;
		clearResetTimer();
		setLabel('Copied');
		announce('Address copied');
		resetTimerRef.current = window.setTimeout(() => {
			resetTimerRef.current = null;
			setLabel('Copy address');
		}, 2000);
	};

	const onFailure = () => {
		if (!mountedRef.current) return;
		clearResetTimer();
		setLabel(text);
		announce(`Copy failed. The address is ${text}`);
	};

	const tryFallback = () => {
		if (fallbackCopy(text)) {
			onSuccess();
		} else {
			onFailure();
		}
	};

	const onClick = () => {
		if (!navigator.clipboard?.writeText) {
			tryFallback();
			return;
		}
		navigator.clipboard.writeText(text).then(onSuccess, tryFallback);
	};

	return (
		<button
			type="button"
			className="copy"
			data-state={label === 'Copied' ? 'done' : undefined}
			onClick={onClick}
		>
			{/* Keyed so each new label arrives with a short swap instead of a jump. */}
			<span key={label}>
				{label === 'Copied' && <TickIcon />}
				{label}
			</span>
		</button>
	);
}
