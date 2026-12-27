// Single source of truth for profile copy, links and dates used across the site.
// Also read at build time by scripts/llms.mjs to generate public/llms.txt.
// Anything marked TODO is a fact that still needs to be filled in.

export const SITE_URL = 'https://rohan-jain.com';

export const profile = {
	name: 'Rohan Jain',
	// The one opening line used on the site, GitHub and LinkedIn.
	tagline:
		'I build AI systems and test whether what works on a benchmark still works on real data.',
	subline:
		'Software engineer (3 years at Goldman Sachs), now an MCS student at UIUC working on LLM evaluation, NLP and robot learning.',
	description:
		'Rohan Jain is an MCS student at UIUC, a former Software Engineer II at Goldman Sachs, and co-author of an LREC-COLING 2024 paper. He is a software engineer moving into AI systems and works on LLM evaluation, NLP and robot learning.',
	disambiguatingDescription:
		'Rohan Jain is a Master of Computer Science (MCS) student at the University of Illinois Urbana-Champaign (UIUC) and a Graduate Research Assistant in machine learning at RailTEC (University of Illinois), working on track geometry. He is a former Software Engineer II at Goldman Sachs in Bengaluru and a B.Tech Computer Science graduate of IIIT Delhi (LCS2 lab) who co-authored the LREC-COLING 2024 paper EROS: Entity-Driven Controlled Policy Document Summarization.',
	alternateNames: ['rohanj-02', 'rohanj02', 'rohanj_02'] as const,
	location: 'Urbana, IL',
	email: 'rohan.jain02@gmail.com',
	seeking:
		'Looking for Summer 2027 AI/ML and software engineering internships.',
};

export type SocialLink = {
	name: string;
	href: string;
	kind:
		| 'linkedin'
		| 'github'
		| 'email'
		| 'scholar'
		| 'alphaxiv'
		| 'x'
		| 'huggingface'
		| 'instagram';
};

export const socials: SocialLink[] = [
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/rohanj02/',
		kind: 'linkedin',
	},
	{ name: 'GitHub', href: 'https://github.com/rohanj-02', kind: 'github' },
	{
		name: 'Google Scholar',
		href: 'https://scholar.google.com/citations?user=pOmyB_IAAAAJ&hl=en',
		kind: 'scholar',
	},
	{
		name: 'alphaXiv',
		href: 'https://www.alphaxiv.org/@rohan-jain-2',
		kind: 'alphaxiv',
	},
	{ name: 'X', href: 'https://x.com/rohanj_02', kind: 'x' },
	{
		name: 'Hugging Face',
		href: 'https://huggingface.co/rohanj02',
		kind: 'huggingface',
	},
	{
		name: 'Instagram',
		href: 'https://www.instagram.com/rohanj_02/',
		kind: 'instagram',
	},
	{ name: 'Email', href: `mailto:${profile.email}`, kind: 'email' },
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
		title: 'Graduate Research Assistant, Machine Learning',
		place: 'Urbana, IL',
		dates: 'Fall 2026 – present',
		points: [
			'Forecasting how railway track alignment degrades between maintenance cycles from repeated inspection-car runs.',
			'Aligning inspection runs to each other, measuring sensor noise, and forecasting across 1 to 12 month horizons with gradient-boosted models.',
		],
	},
	{
		org: 'Goldman Sachs',
		orgUrl: 'https://www.goldmansachs.com/',
		title: 'Software Engineer II (promoted January 2026)',
		place: 'Bengaluru, India',
		dates: 'Jul 2023 – Jul 2026',
		points: [
			'Secure-SDLC engineering: cut p99.9 latency from 60s to 500ms on services handling 1M+ requests a day (multi-level caching, asynchronous processing), and raised availability from 97% to 99.9% by re-architecting HAProxy failover.',
			"Shipped the team's security CI/CD check as a Claude Code and GitHub Copilot skill, so developers get feedback in seconds instead of about 4 minutes.",
			'Built a retrieval-augmented generation (RAG) service over internal governance policies with OpenAI APIs and FAISS.',
			'Cut integration-test time by 70% with a Python regression suite, and moved workloads to AWS with Terraform.',
			'As Software Engineer II, led delivery of 6 projects and mentored junior engineers through code and design reviews.',
			'Joined after a 2022 summer analyst internship, where I moved 10GB+ of logs a day into BigQuery and made incident response 75% faster.',
		],
	},
	{
		org: 'Memboro',
		title: 'Founding engineer',
		place: 'Delhi, India',
		dates: 'Sep 2020 – Mar 2022',
		points: [
			'Helped build a social platform for the creator economy from the ground up, where creators offer paid subscription tiers to fans, much like Patreon (Django back end, Razorpay payments).',
			'Cut page load from 4.26s to 776ms by moving the front end from React to Next.js.',
		],
	},
	{
		org: 'IIIT Delhi',
		orgUrl: 'https://www.iiitd.ac.in/',
		title: 'B.Tech in Computer Science, CGPA 9.26',
		place: 'New Delhi, India',
		dates: 'Jul 2019 – Jun 2023',
		points: [
			'NLP research in the LCS2 lab (Nov 2021 – May 2023), which led to the EROS paper.',
			'Awarded the Chanakya Fellowship for NLP research; won HackPSU 2021.',
		],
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
			{ label: 'Code & data', href: 'https://github.com/joykirat18/EROS' },
		],
		summary:
			'Controlled summarization of privacy policies that keeps the privacy entities users care about. Introduced the PD-Sum dataset (150 policy documents, 9,094 labeled entities) and a span-based entity extractor that set the state of the art on privacy-entity extraction (0.58 F1); summaries are steered toward those entities with PPO.',
	},
];

export const research = {
	lab: 'LCS2 (Laboratory for Computational Social Systems), IIIT Delhi',
	labUrl: 'https://lcs2.in/',
	dates: 'Nov 2021 – May 2023',
	summary:
		'Undergraduate research in NLP with Dr. Md. Shad Akhtar, which led to the LREC-COLING 2024 paper above.',
};

/** Description of the projects page, for its metadata and the sitemap. */
export const PROJECTS_DESCRIPTION =
	'Projects by Rohan Jain across AI engineering, NLP, and robotics and vision, plus earlier work.';
