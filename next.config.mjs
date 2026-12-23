import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasResume = fs.existsSync(
	path.join(__dirname, 'public', 'resume-rohan-jain.pdf')
);

const isDev = process.env.NODE_ENV === 'development';

// Vercel injects its toolbar and comments widget into preview deployments only.
// Allow its sources there (see vercel.com/docs/vercel-toolbar/managing-toolbar);
// production and local dev keep the strict policy.
const isPreview = process.env.VERCEL_ENV === 'preview';
const toolbar = (...sources) => (isPreview ? sources : []);

const directive = (name, ...sources) => [name, ...sources].join(' ');

const contentSecurityPolicy = [
	"default-src 'self'",
	"base-uri 'self'",
	"object-src 'none'",
	"frame-ancestors 'none'",
	directive(
		'style-src',
		"'self'",
		"'unsafe-inline'",
		...toolbar('https://vercel.live')
	),
	directive(
		'font-src',
		"'self'",
		...toolbar('https://vercel.live', 'https://assets.vercel.com')
	),
	directive(
		'img-src',
		"'self'",
		'data:',
		'blob:',
		...toolbar('https://vercel.live', 'https://vercel.com')
	),
	"media-src 'self'",
	directive(
		'script-src',
		"'self'",
		"'unsafe-inline'",
		...(isDev ? ["'unsafe-eval'"] : []),
		'https://va.vercel-scripts.com',
		...toolbar('https://vercel.live')
	),
	directive(
		'connect-src',
		"'self'",
		'https://vitals.vercel-insights.com',
		...toolbar('https://vercel.live', 'wss://ws-us3.pusher.com')
	),
	...(isPreview ? [directive('frame-src', 'https://vercel.live')] : []),
].join('; ');

const securityHeaders = [
	{ key: 'X-Content-Type-Options', value: 'nosniff' },
	{ key: 'X-Frame-Options', value: 'DENY' },
	{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
	{
		key: 'Permissions-Policy',
		value: 'camera=(), microphone=(), geolocation=()',
	},
	{ key: 'Content-Security-Policy', value: contentSecurityPolicy },
];

const mutableAssetCacheHeader = [
	{
		key: 'Cache-Control',
		value: 'public, max-age=86400, stale-while-revalidate=604800',
	},
];

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	env: {
		NEXT_PUBLIC_HAS_RESUME: hasResume ? 'true' : 'false',
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: securityHeaders,
			},
			{
				source: '/images/:path*',
				headers: mutableAssetCacheHeader,
			},
			{
				source: '/docs/:path*',
				headers: mutableAssetCacheHeader,
			},
			{
				source: '/resume-rohan-jain.pdf',
				headers: mutableAssetCacheHeader,
			},
			{
				source: '/favicon.ico',
				headers: mutableAssetCacheHeader,
			},
			{
				source:
					'/:icon(apple-touch-icon|favicon-16x16|favicon-32x32|android-chrome-192x192|android-chrome-512x512).png',
				headers: mutableAssetCacheHeader,
			},
		];
	},
	async redirects() {
		return [
			{
				// The old résumé had outdated details; send old links to the new file or home.
				source: '/resume-rohanjain.pdf',
				destination: hasResume ? '/resume-rohan-jain.pdf' : '/',
				permanent: false,
			},
			...(!hasResume
				? [
						{
							// Avoid 404s on the new résumé URL until public/resume-rohan-jain.pdf is added.
							source: '/resume-rohan-jain.pdf',
							destination: '/',
							permanent: false,
						},
					]
				: []),
			{
				// Keep one canonical host.
				source: '/:path*',
				has: [{ type: 'host', value: 'rohanj02.vercel.app' }],
				destination: 'https://rohan-jain.com/:path*',
				permanent: true,
			},
		];
	},
};

export default nextConfig;
