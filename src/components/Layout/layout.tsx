import React from 'react';
import Head from 'next/head';
import { Besley, Libre_Franklin } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { profile, SITE_URL } from '@/data/site';
import SiteBar from './SiteBar';
import Footer from './Footer';
import Cursor from './Cursor';
import ConstructionCrew from './ConstructionCrew';
import {
	MotionPreferenceProvider,
	useMotionPreference,
} from './MotionPreference';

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

function LayoutShell({ children }: { children: React.ReactNode }) {
	const { paused, ready } = useMotionPreference();
	const ogImage = `${SITE_URL}/images/og-image.png`;
	return (
		// The colour theme lives in styles/globals.css; midnight (navy and crimson) is the default.
		<div
			className={`site ${besley.variable} ${franklin.variable}`}
			data-theme="midnight"
			data-motion={ready ? (paused ? 'paused' : 'running') : undefined}
		>
			<Head>
				<link rel="icon" href="/favicon.ico" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta charSet="utf-8" />
				<meta name="theme-color" content="#1a2331" />
				<meta property="og:type" content="website" />
				<meta property="og:site_name" content={profile.name} key="ogsitename" />
				<meta property="og:image" content={ogImage} key="ogimage" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
				<meta name="twitter:card" content="summary_large_image" key="twcard" />
				<meta name="twitter:image" content={ogImage} key="twimage" />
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

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<MotionPreferenceProvider>
			<LayoutShell>{children}</LayoutShell>
		</MotionPreferenceProvider>
	);
}
