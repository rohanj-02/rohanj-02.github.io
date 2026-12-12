import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasResume = fs.existsSync(
	path.join(__dirname, 'public', 'resume-rohan-jain.pdf')
);

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	env: {
		NEXT_PUBLIC_HAS_RESUME: hasResume ? 'true' : 'false',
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
