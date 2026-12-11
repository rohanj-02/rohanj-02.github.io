import React, { useEffect, useState } from 'react';
import Navbar from './navbar/Navbar';
import { ThemeContext } from '../../context/ThemeContext';
import Head from 'next/head';
import { profile, SITE_URL } from '@/data/site';
import Footer from './Footer';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

type LayoutPropTypes = {
	children: React.ReactNode;
};
export default function Layout({ children }: LayoutPropTypes) {
	const [theme, setTheme] = useState('');
	useEffect(() => {
		const storedTheme = window.localStorage.getItem('theme_preference');
		if (storedTheme) {
			// Reading the saved theme from the browser after hydration is intentional.
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setTheme(storedTheme);
		} else {
			const themePreference = 'theme-dark';
			window.localStorage.setItem('theme_preference', themePreference);
			setTheme(themePreference);
		}
	}, []);
	const toggleTheme = () => {
		if (theme === 'theme-light') {
			setTheme('theme-dark');
			window.localStorage.setItem('theme_preference', 'theme-dark');
		} else {
			setTheme('theme-light');
			window.localStorage.setItem('theme_preference', 'theme-light');
		}
	};

	const pageTitle = `${profile.name} | AI systems, NLP and software engineering`;
	const description = profile.description;
	const ogImage = `${SITE_URL}/images/og-image.png`;
	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			<div className={theme + ' bg-primary text-secondary'}>
				<Head>
					<title>{pageTitle}</title>
					<link rel="icon" href="/favicon.ico" />
					<meta name="viewport" content="width=device-width, initial-scale=1" />
					<meta charSet="utf-8" />
					<meta name="description" content={description} key="desc" />
					<link rel="canonical" href={SITE_URL} key="canonical" />
					<meta property="og:type" content="website" />
					<meta property="og:title" content={pageTitle} key="ogtitle" />
					<meta property="og:description" content={description} key="ogdesc" />
					<meta property="og:url" content={SITE_URL} key="ogurl" />
					<meta
						property="og:site_name"
						content={profile.name}
						key="ogsitename"
					/>
					<meta property="og:image" content={ogImage} key="ogimage" />
					<meta property="og:image:width" content="1200" />
					<meta property="og:image:height" content="630" />
					<meta
						property="og:image:alt"
						content={`${profile.name}: ${profile.tagline}`}
					/>
					<meta
						name="twitter:card"
						content="summary_large_image"
						key="twcard"
					/>
					<meta name="twitter:image" content={ogImage} key="twimage" />
				</Head>

				<Navbar />
				{children}
				<Footer />
				<Analytics />
				<SpeedInsights />
			</div>
		</ThemeContext.Provider>
	);
}
