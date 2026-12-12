import { profile } from '@/data/site';

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="wrap">
				{profile.name} · {profile.location}
			</div>
		</footer>
	);
}
