// Writes public/llms.txt from site metadata and project files before each build.
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.SITE_URL || 'https://rohan-jain.com').replace(
	/\/+$/,
	''
);
const ROOT = process.cwd();
const PROJECTS_DIR = path.join(ROOT, 'src/projects');
const PUBLIC_DIR = path.join(ROOT, 'public');

const RECENT_ORDER = [
	'word-before-the-verdict',
	'binocular',
	'railtec',
	'expense-extractor',
	'ifind',
];

const EARLIER_ORDER = [
	'thesnapfuel',
	'styra',
	'ser',
	'memboro',
	'resetmsm',
	'library',
	'colorswitch',
	'rummy',
	'pixels',
];

function isPlaceholder(value) {
	return typeof value === 'string' && value.trim().startsWith('TODO');
}

function cleanText(value) {
	if (!value || isPlaceholder(value)) return '';
	return String(value).replace(/\s+/g, ' ').trim();
}

function loadProjects() {
	const files = fs
		.readdirSync(PROJECTS_DIR)
		.filter(f => f.endsWith('.json'))
		.sort();

	const map = new Map();
	for (const file of files) {
		const slug = file.replace(/\.json$/, '');
		const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf8');
		let data;
		try {
			data = JSON.parse(raw);
		} catch (err) {
			throw new Error(`Failed to parse ${file}: ${err.message}`);
		}
		if (!data.name || typeof data.name !== 'string') {
			throw new Error(`Project file ${file} is missing a valid "name" field.`);
		}
		map.set(slug, { slug, ...data });
	}
	return map;
}

function formatProjectLine(project) {
	const summary = cleanText(project.summary) || cleanText(project.description);
	const tech =
		Array.isArray(project.technologies) && project.technologies.length > 0
			? ` (${project.technologies.join(', ')})`
			: '';
	return `- [${project.name}](${SITE}/projects/${project.slug}): ${summary}${tech}`;
}

const projectMap = loadProjects();
const allSlugs = Array.from(projectMap.keys());
const known = new Set([...RECENT_ORDER, ...EARLIER_ORDER]);
const extraSlugs = allSlugs.filter(s => !known.has(s)).sort();

const recentProjects = [...RECENT_ORDER, ...extraSlugs]
	.map(s => projectMap.get(s))
	.filter(Boolean);
const earlierProjects = EARLIER_ORDER.map(s => projectMap.get(s)).filter(
	Boolean
);

const hasResume = fs.existsSync(path.join(PUBLIC_DIR, 'resume-rohan-jain.pdf'));
const hasSerPaper = fs.existsSync(
	path.join(PUBLIC_DIR, 'docs', 'SER_Paper.pdf')
);

const documentLines = [
	'- [EROS: Entity-Driven Controlled Policy Document Summarization (LREC-COLING 2024)](https://aclanthology.org/2024.lrec-main.551): Co-authored by Joykirat Singh, Sehban Fazili, Rohan Jain, and Md. Shad Akhtar. Introduced the PD-Sum dataset (150 policy documents, 9,094 labeled entities) and a span-based privacy-entity extractor (0.58 F1) with PPO-steered summarization.',
	'- [EROS arXiv Preprint](https://arxiv.org/abs/2403.00141): Open-access preprint of the LREC-COLING 2024 EROS paper.',
];

if (hasSerPaper) {
	documentLines.push(
		`- [Speech Emotion Recognition Paper (PDF)](${SITE}/docs/SER_Paper.pdf): Deep learning models for speech emotion recognition using MFCC and spectrogram features on the EMO DB dataset.`
	);
}

if (hasResume) {
	documentLines.push(
		`- [Résumé (PDF)](${SITE}/resume-rohan-jain.pdf): Current résumé for Rohan Jain.`
	);
} else {
	documentLines.push(
		`- [Contact & Résumé Request](${SITE}/#contact): Résumé PDF available upon request via rohan.jain02@gmail.com.`
	);
}

const content = `# Rohan Jain

> Software engineer moving into AI systems: Master of Computer Science (MCS) student at the University of Illinois Urbana-Champaign (UIUC, Aug 2026 – May 2028 expected), formerly Software Engineer II at Goldman Sachs (3 years, 2023–2026), B.Tech in Computer Science from IIIT Delhi (2019–2023), and co-author of an LREC-COLING 2024 paper (EROS). Focus areas: LLM evaluation, NLP, computer vision, robot learning, and production software engineering.

## Key Pages

- [Home](${SITE}): Overview of Rohan Jain, recent AI/ML findings, work ledger, experience, and contact details.
- [Projects](${SITE}/projects): Full index of recent AI/ML case studies and earlier software engineering projects.

## Background & Experience

- **University of Illinois Urbana-Champaign (UIUC)** — Master of Computer Science, AI systems focus (Aug 2026 – May 2028 expected). Coursework: CS 444 (Deep Learning for Computer Vision), CS 546 (Advanced NLP), CS 588 (Autonomous Vehicle System Engineering), ECE 587 (Robot Learning).
- **RailTEC, UIUC** — Data science, track geometry (Fall 2026 – present). Aligning railway inspection-car runs, measuring sensor noise, and training gradient-boosted forecasting models over 1–12 month horizons.
- **Goldman Sachs** — Software Engineer II, Secure-SDLC Engineering (2023 – 2026, promoted January 2026; joined after 2022 summer analyst internship). Built and operated a high-throughput platform on Spring Boot and AWS, plus an internal RAG prototype over governance policies.
- **Memboro** — Founding engineer (2020 – 2021). Built a creator subscription platform with React, Redux, Next.js, Django, and Razorpay.
- **IIIT Delhi** — B.Tech in Computer Science, CGPA 9.26 (2019 – 2023). Undergraduate NLP research in the LCS2 lab with Dr. Md. Shad Akhtar.

## Recent Case Studies & AI/ML Projects

${recentProjects.map(formatProjectLine).join('\n')}

## Earlier Projects (2020–2021)

${earlierProjects.map(formatProjectLine).join('\n')}

## Publications & Documents

${documentLines.join('\n')}

## Profiles & Contact

- [GitHub](https://github.com/rohanj-02): Open-source repositories and project code.
- [LinkedIn](https://www.linkedin.com/in/rohanj02/): Professional profile and experience history.
- [Email](mailto:rohan.jain02@gmail.com): Direct contact (Urbana, IL).
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), content);
