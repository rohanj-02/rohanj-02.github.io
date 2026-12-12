// Single source of truth for profile copy, links and dates used across the site.
// Also read at build time by scripts/llms.mjs to generate public/llms.txt.
// Anything marked TODO is a fact that still needs to be filled in.

export const SITE_URL = 'https://rohan-jain.com';

export const profile = {
	name: 'Rohan Jain',
	// The one opening line used on the site, GitHub and LinkedIn.
	tagline:
		'I build AI systems and test whether they still work on real data, not just on the benchmark.',
	subline:
		'Software engineer (3 years at Goldman Sachs), now an MCS student at UIUC working on LLM evaluation, NLP and robot learning.',
	description:
		'Rohan Jain is a software engineer moving into AI systems: MCS student at UIUC, formerly a Software Engineer II at Goldman Sachs, and co-author of an LREC-COLING 2024 paper. He works on LLM evaluation, NLP and robot learning.',
	location: 'Urbana, IL',
	email: 'rohan.jain02@gmail.com',
	seeking:
		'Looking for Summer 2027 AI engineering, ML and software engineering internships.',
};

export type SocialLink = {
	name: string;
	href: string;
	kind: 'linkedin' | 'github' | 'email' | 'scholar';
};

// TODO: add your Google Scholar profile URL. The Scholar icon only shows once this is set.
const SCHOLAR_URL = '';

export const socials: SocialLink[] = [
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/rohanj02/',
		kind: 'linkedin',
	},
	{ name: 'GitHub', href: 'https://github.com/rohanj-02', kind: 'github' },
	{ name: 'Email', href: `mailto:${profile.email}`, kind: 'email' },
	...(SCHOLAR_URL
		? [{ name: 'Google Scholar', href: SCHOLAR_URL, kind: 'scholar' as const }]
		: []),
];

// The résumé link appears only when public/resume-rohan-jain.pdf exists at build time
// (see next.config.js, which sets NEXT_PUBLIC_HAS_RESUME).
export const RESUME_PATH = '/resume-rohan-jain.pdf';
export const hasResume = process.env.NEXT_PUBLIC_HAS_RESUME === 'true';

export type Role = {
	org: string;
	orgUrl?: string;
	title: string;
	place: string;
	dates: string;
	points: string[];
};

export const experience: Role[] = [
	{
		org: 'University of Illinois Urbana-Champaign',
		orgUrl: 'https://illinois.edu/',
		title: 'Master of Computer Science, AI systems focus',
		place: 'Urbana, IL',
		dates: 'Aug 2026 – May 2028 (expected)',
		points: [
			'Fall 2026: CS 444 (Deep Learning for Computer Vision) and CS 546 (Advanced NLP).',
			'Spring 2027: CS 588 (Autonomous Vehicle System Engineering) and ECE 587 (Robot Learning).',
		],
	},
	{
		org: 'RailTEC, UIUC',
		title: 'Data science, track geometry',
		place: 'Urbana, IL',
		dates: 'Fall 2026 – present',
		points: [
			'Forecasting how railway track alignment degrades between maintenance cycles from repeated inspection-car runs.',
			'Methods: aligning inspection runs to each other, measuring sensor noise, and gradient-boosted forecasting models across 1 to 12 month horizons.',
		],
	},
	{
		org: 'Goldman Sachs',
		orgUrl: 'https://www.goldmansachs.com/',
		title: 'Software Engineer II (promoted January 2026)',
		place: 'Bengaluru, India',
		// TODO: confirm exact start and end months.
		dates: '2023 – 2026',
		points: [
			'Secure-SDLC Engineering: built and ran a high-throughput platform on Spring Boot and AWS, with work on latency, reliability, CI/CD and observability.',
			'Built a retrieval-augmented generation (RAG) prototype over internal governance policies.',
			// TODO (optional): add the latency and availability results from your résumé, if you are comfortable publishing them.
			// TODO (optional): one line on what you built during the 2022 internship.
			'Joined after a 2022 summer analyst internship.',
		],
	},
	{
		org: 'Memboro',
		title: 'Founding engineer',
		place: 'Remote',
		// TODO: confirm dates.
		dates: '2020 – 2021',
		points: [
			'Helped build a creator subscription platform from the ground up: React, Redux and Next.js front end, Django back end, Razorpay payments.',
		],
	},
	{
		org: 'IIIT Delhi',
		orgUrl: 'https://www.iiitd.ac.in/',
		title: 'B.Tech in Computer Science, CGPA 9.26',
		place: 'New Delhi, India',
		dates: '2019 – 2023',
		points: ['NLP research in the LCS2 lab, which led to the EROS paper.'],
	},
];

export type Publication = {
	title: string;
	authors: string;
	venue: string;
	links: { label: string; href: string }[];
	summary: string;
};

export const publications: Publication[] = [
	{
		title: 'EROS: Entity-Driven Controlled Policy Document Summarization',
		authors: 'Joykirat Singh, Sehban Fazili, Rohan Jain, Md. Shad Akhtar',
		venue: 'LREC-COLING 2024, Torino, Italy',
		links: [
			{ label: 'Paper', href: 'https://aclanthology.org/2024.lrec-main.551' },
			{ label: 'arXiv', href: 'https://arxiv.org/abs/2403.00141' },
		],
		summary:
			'Controlled summarization of privacy policies that keeps the privacy entities users care about. Introduced the PD-Sum dataset (150 policy documents, 9,094 labeled entities) and a span-based entity extractor that set the state of the art on privacy-entity extraction (0.58 F1); summaries are steered toward those entities with PPO.',
	},
];

export const research = {
	lab: 'LCS2 (Laboratory for Computational Social Systems), IIIT Delhi',
	labUrl: 'https://lcs2.in/',
	// TODO: confirm dates.
	dates: 'TODO: dates',
	summary:
		'Undergraduate research in NLP with Dr. Md. Shad Akhtar, which led to the LREC-COLING 2024 paper above.',
};
