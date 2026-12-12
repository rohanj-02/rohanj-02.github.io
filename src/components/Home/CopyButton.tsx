import { useState } from 'react';
import { TickIcon } from './icons';

/** Copies the email address; announces the result through the page's live region. */
export default function CopyButton({ text }: { text: string }) {
	const [label, setLabel] = useState('Copy address');

	const announce = (msg: string) => {
		const live = document.getElementById('live');
		if (live) live.textContent = msg;
	};

	const onClick = () => {
		if (!navigator.clipboard?.writeText) {
			setLabel(text);
			return;
		}
		navigator.clipboard.writeText(text).then(
			() => {
				setLabel('Copied');
				announce('Address copied');
				setTimeout(() => setLabel('Copy address'), 2000);
			},
			() => {
				setLabel(text);
				announce(`Copy failed. The address is ${text}`);
			}
		);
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
