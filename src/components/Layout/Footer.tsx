import { profile } from '@/data/site';

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="site-footer">
			<div className="wrap">
				© <span suppressHydrationWarning>{year}</span> {profile.name} ·{' '}
				{profile.location}
			</div>
		</footer>
	);
}
