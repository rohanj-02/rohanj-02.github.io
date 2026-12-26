// Copy for the home page (the "Field Ledger" design in DESIGN.md).
// Profile facts, links and experience come from site.ts; this file holds the
// wording that only the home page uses. Edit the text here.
import { Track } from '@/types/project';

export const hero = {
	// The greeting from the original site; the name follows in the accent colour.
	greeting: 'Hello, I am',
	credential: 'MCS at UIUC · 3 years at Goldman Sachs',
	findingLabel: 'Latest finding',
	finding:
		'Having a second model review an LLM judge only improved accuracy when the reviewer was the stronger judge.',
	findingLink: { label: 'See the test', href: '#p-word-before-the-verdict' },
	availability:
		'Open to Summer 2027 AI/ML and software engineering internships',
};

// The byline on the link-preview image, one entry per line. After editing it,
// remake the image with scripts/og-image/render.mjs.
export const shareImage = {
	byline: ['CS Master’s @ UIUC', '3 years at Goldman Sachs'],
};

export const workSection = {
	title: 'Work, and what it showed',
	intro:
		'Newest first: what I tested or built, and what it showed. Pick a tab for your track.',
	more: 'Older projects are on',
};

export const experienceSection = {
	title: 'Experience',
	intro:
		'Three years shipping production software at Goldman Sachs, then graduate work at UIUC.',
	tools: 'I work mostly in Python, PyTorch, Hugging Face, React and Java.',
};

export const contactSection = {
	title: 'Hiring for Summer 2027?',
	// One personal line, kept short on purpose.
	offClock:
		"Off the clock, I'm training to run a marathon by mid-2027 and photographing landscapes wherever I travel.",
};

export type DiagramKind =
	'swap' | 'grid45' | 'runs' | 'merge' | 'overrule' | 'landings';

export type LedgerLink = { label: string; href: string; external?: boolean };

export type LedgerEntry = {
	/** Anchor id is `p-<key>`. */
	key: string;
	title: string;
	when: string;
	where: string;
	tracks: Track[];
	what: string;
	/** His part in a team project; leave it out for solo work. */
	role?: string;
	/** "result": the project has a finding (set in the serif). "status": still in progress. */
	kind: 'result' | 'status';
	showed?: string;
	rest?: string;
	diagram?: DiagramKind;
	caption?: string;
	/** EROS shows its paper's numbers instead of a diagram. */
	numbers?: { label: string; value: string }[][];
	links: LedgerLink[];
};

export const ledger: LedgerEntry[] = [
	{
		key: 'word-before-the-verdict',
		title: 'Word Before the Verdict',
		when: 'Fall 2026',
		where: 'CS 546, UIUC',
		tracks: ['nlp', 'ai-engineering'],
		what: 'LLM judges can be biased by answer order, a date label, or a "domain expert" tag. Across seven judges and four benchmarks, we tested whether notes about the judge\'s own bias or a second-model reviewer improve verdict accuracy.',
		role: 'Code development and analysis of the results.',
		kind: 'result',
		showed:
			'A reviewer model only improved accuracy when it was stronger than the judge it reviewed.',
		rest: "On LLMBar, Qwen3.5 9B reviewing Claude Haiku 5.5's verdicts dropped accuracy by 13 points, while GPT-6.1 Terra raised it by 21. Bias notes lowered measured bias, but none raised average accuracy by more than about a point.",
		diagram: 'overrule',
		caption:
			'Of every 10 verdicts the reviewer changed, how many it got right (31% and 91%), reviewing Claude Haiku 5.5 on LLMBar.',
		links: [
			{ label: 'Read the write-up', href: '/projects/word-before-the-verdict' },
			{
				label: 'Explore the results',
				href: 'https://pages.rohan-jain.com/word-before-verdict/',
				external: true,
			},
			// Code link removed while the repo is private: https://github.com/rohanj-02/word-before-verdict. Add it back once the repo is public.
		],
	},
	{
		key: 'binocular',
		title: 'Binocular',
		when: 'Fall 2026',
		where: 'CS 444, UIUC',
		tracks: ['robotics', 'ai-engineering'],
		what: 'Fusing two frozen foundation models, SAM3 and DINOv3, into an attention-gated U-Net for binary segmentation of cluttered and camouflaged scenes.',
		role: 'Data pipelines, validation tuning and the evaluation code. With Kinjalk Parth and Yashwin Agrawal.',
		kind: 'result',
		showed:
			"Before we trusted any comparison, our evaluation code reproduced SAM2-UNeXT's published scores from its released prediction maps on 45 of 45 dataset and metric pairs.",
		rest: 'In controlled encoder swaps, DINOv3 beat ViT-L by 0.57 S-measure points on a 0 to 100 scale.',
		diagram: 'grid45',
		caption: '45 of 45 published scores reproduced before any comparison.',
		links: [
			{ label: 'Read the write-up', href: '/projects/binocular' },
			// Code link removed while the repo is private: https://github.com/MasterKinjalk/Binocular. Add it back once the repo is public.
		],
	},
	{
		key: 'railtec',
		title: 'Railway track forecasting',
		when: 'Fall 2026 to now',
		where: 'RailTEC, UIUC',
		tracks: ['robotics', 'ai-engineering'],
		what: 'Forecasting how railway track alignment degrades between maintenance cycles, from repeated inspection-car runs that are noisy and never line up exactly.',
		role: 'Data pipeline, noise analysis and forecasting models.',
		kind: 'status',
		rest: 'Method so far: align runs along the track, measure how much of each signal is sensor noise, then forecast peak alignment 1 to 12 months out with gradient-boosted models. Results stay internal for now.',
		diagram: 'runs',
		caption: 'Method sketch, not real data: align the runs, then forecast.',
		links: [{ label: 'Read the write-up', href: '/projects/railtec' }],
	},
	{
		key: 'groundwork',
		title: 'Groundwork',
		when: '2026',
		where: 'Personal project',
		tracks: ['robotics', 'ai-engineering'],
		what: 'Local pipeline that tracks pose in side-view treadmill phone video to check for overstriding against 327 healthy runners, adjusted for speed.',
		kind: 'status',
		rest: "On a running coach's demo of both styles, it returns “not detected” where the coach shows no overstriding and “likely” on the clip the coach calls overstriding.",
		diagram: 'landings',
		caption: 'Same runner at the same speed, lined up at the hip.',
		links: [
			{
				label: 'Try the demo',
				href: 'https://pages.rohan-jain.com/groundwork/',
				external: true,
			},
			{ label: 'Read the write-up', href: '/projects/groundwork' },
			{
				label: 'Code',
				href: 'https://github.com/rohanj-02/groundwork',
				external: true,
			},
		],
	},
	{
		key: 'expense-extractor',
		title: 'Expense extractor',
		when: '2026',
		where: 'Personal project',
		tracks: ['ai-engineering'],
		what: 'Local pipeline that turns bank statements and transaction emails into deduplicated, categorized expenses.',
		kind: 'status',
		rest: 'A tiered categorizer trained on past expenses handles clear rows first; a local agent investigates uncertain rows with supporting evidence before anything reaches the database.',
		diagram: 'merge',
		caption: 'Four records merged into one expense (illustrative example).',
		links: [
			{ label: 'Read the write-up', href: '/projects/expense-extractor' },
			{
				label: 'Code',
				href: 'https://github.com/rohanj-02/expense-extractor',
				external: true,
			},
		],
	},
	{
		key: 'eros',
		title: 'EROS: entity-driven policy summarization',
		when: '2024',
		where: 'LREC-COLING 2024, Torino',
		tracks: ['nlp'],
		what: 'Privacy policies bury the details people care about. We built PD-Sum, a dataset of labelled privacy entities, and steered summaries toward those entities with reinforcement learning (PPO).',
		role: 'Co-author, with Joykirat Singh, Sehban Fazili and Md. Shad Akhtar.',
		kind: 'result',
		showed:
			'Our span-based extractor set the state of the art on privacy-entity extraction at 0.58 F1.',
		numbers: [
			[
				{ label: 'Policies in PD-Sum', value: '150' },
				{ label: 'Labelled entities', value: '9,094' },
			],
			[{ label: 'Our extractor, F1', value: '0.58' }],
		],
		links: [
			{
				label: 'Read the paper',
				href: 'https://aclanthology.org/2024.lrec-main.551',
				external: true,
			},
			{
				label: 'arXiv',
				href: 'https://arxiv.org/abs/2403.00141',
				external: true,
			},
			{
				label: 'Code & data',
				href: 'https://github.com/joykirat18/EROS',
				external: true,
			},
		],
	},
];
