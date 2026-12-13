import { useEffect, useState } from 'react';
import { wipNote } from '@/data/site';

/*
 * A small "work in progress" note, bottom-left on every page. It arrives a moment after the
 * page so it never competes with the first read, and once dismissed it stays dismissed (per
 * browser, keyed by wipNote.id). Nothing renders on the server, so there is no flash for people
 * who already closed it.
 */
export default function WipNote() {
	const [open, setOpen] = useState(false);
	const [leaving, setLeaving] = useState(false);
	const key = `note:${wipNote.id}`;

	useEffect(() => {
		let seen = false;
		try {
			seen = localStorage.getItem(key) === 'closed';
		} catch {
			// Storage blocked: show it, it just won't be remembered.
		}
		if (seen) return;
		const t = window.setTimeout(() => setOpen(true), 1400);
		return () => window.clearTimeout(t);
	}, [key]);

	if (!open) return null;

	const close = () => {
		try {
			localStorage.setItem(key, 'closed');
		} catch {
			// ignore
		}
		setLeaving(true);
		window.setTimeout(() => setOpen(false), 220);
	};

	return (
		<aside
			className="wip"
			data-leaving={leaving ? '' : undefined}
			aria-labelledby="wip-t"
		>
			<svg className="wip-mark" viewBox="0 0 40 40" aria-hidden="true">
				<path d="M20 9c6 0 11 4 11 10s-4 12-11 12S9 26 9 20s5-11 11-11Z" />
				<path d="M20 4c8 0 16 6 16 15s-7 17-16 17S4 29 4 20 12 4 20 4Z" />
				<circle cx="20" cy="20" r="4" />
			</svg>
			<div className="wip-copy">
				<p id="wip-t" className="wip-t">
					{wipNote.title}
				</p>
				<p className="wip-b">{wipNote.body}</p>
			</div>
			<button type="button" className="wip-x" onClick={close}>
				{wipNote.dismiss}
			</button>
		</aside>
	);
}
