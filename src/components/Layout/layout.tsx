import React from 'react';
import Head from 'next/head';
import { Besley, Libre_Franklin } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { hero, shareImage } from '@/data/home';
import { profile, SITE_URL, socials } from '@/data/site';
import SiteBar from './SiteBar';
import Footer from './Footer';
import Cursor from './Cursor';
import ConstructionCrew from './ConstructionCrew';

// Self-hosted at build time by next/font. Roles are set out in DESIGN.md.
const besley = Besley({
	subsets: ['latin'],
	weight: ['400'],
	variable: '--font-besley',
	display: 'swap',
});
const franklin = Libre_Franklin({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-franklin',
	display: 'swap',
});

function getTwitterCreator(): string | undefined {
	const xHref = socials.find(s => s.kind === 'x')?.href;
	if (!xHref) return undefined;
	try {
		const handle = new URL(xHref).pathname.replace(/^\/+|\/+$/g, '');
		return handle ? `@${handle}` : undefined;
	} catch {
		return undefined;
	}
}

const TWITTER_CREATOR = getTwitterCreator();
const OG_IMAGE = `${SITE_URL}/images/og-image.png`;
// Describes the image: keep it in step with scripts/og-image/og-image.html.
const OG_IMAGE_ALT = `Photo of ${profile.name} next to the text: ${hero.greeting} ${profile.name}! ${shareImage.byline.join(', ')}.`;

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		// The colour theme lives in styles/globals.css; midnight (navy and crimson) is the default.
		<div
			className={`site ${besley.variable} ${franklin.variable}`}
			data-theme="midnight"
		>
			<Head>
				<link rel="icon" href="/favicon.ico" />
				<link
					rel="icon"
					type="image/png"
					sizes="32x32"
					href="/favicon-32x32.png"
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="16x16"
					href="/favicon-16x16.png"
				/>
				<link
					rel="apple-touch-icon"
					sizes="180x180"
					href="/apple-touch-icon.png"
				/>
				<link rel="manifest" href="/site.webmanifest" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta charSet="utf-8" />
				<meta name="theme-color" content="#1a2331" />
				<meta property="og:type" content="website" key="ogtype" />
				<meta property="og:locale" content="en_US" key="oglocale" />
				<meta property="og:site_name" content={profile.name} key="ogsitename" />
				<meta property="og:image" content={OG_IMAGE} key="ogimage" />
				<meta property="og:image:alt" content={OG_IMAGE_ALT} key="ogimagealt" />
				<meta property="og:image:width" content="1200" key="ogimagewidth" />
				<meta property="og:image:height" content="630" key="ogimageheight" />
				<meta name="twitter:card" content="summary_large_image" key="twcard" />
				{TWITTER_CREATOR && (
					<meta
						name="twitter:creator"
						content={TWITTER_CREATOR}
						key="twcreator"
					/>
				)}
				<meta name="twitter:image" content={OG_IMAGE} key="twimage" />
				<meta
					name="twitter:image:alt"
					content={OG_IMAGE_ALT}
					key="twimagealt"
				/>
			</Head>
			<SiteBar />
			<div id="content">{children}</div>
			<Footer />
			<ConstructionCrew />
			<Cursor />
			<Analytics />
			<SpeedInsights />
		</div>
	);
}
