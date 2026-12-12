import { useState } from 'react';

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
		<button type="button" className="copy" onClick={onClick}>
			<span>{label}</span>
		</button>
	);
}
