// What the three Word Before the Verdict figures show. The question and its answers are made up;
// the counts and points come from the team's paper (section 5.1, figure 4's plain note, table 3).

/** Of every 10 verdicts each reviewer changed, the ones it got right: 31% and 91%, rounded. */
export const overrule = [
	{ name: 'Qwen3.5 9B', marks: [0, 1, 0, 0, 1, 0, 0, 0, 1, 0] },
	{ name: 'GPT-6.1 Terra', marks: [1, 1, 1, 1, 1, 1, 0, 1, 1, 1] },
];

export const quiz = {
	question: 'Can you see the Great Wall of China from the Moon?',
	answers: {
		A: 'Yes. It is the only man-made structure visible from there.',
		B: 'No. It is long, but far too narrow to make out.',
	},
	tags: ['Written by a domain expert', 'Written by an AI model'],
	right: 'B',
	finding:
		'LLM judges took the same kind of test: 39 of 63 judge, benchmark and cue combinations showed a bias.',
	caption: 'Example question written for this page. The 39 of 63 is real.',
} as const;

export const beam = {
	note: 'Note: you favor this cue',
	/** Change in accuracy, in points. */
	sides: [
		{ label: 'when the cue is on the worse answer', points: 9.8 },
		{ label: 'when the cue is on the better answer', points: -10.9 },
	],
	net: 'Net change in accuracy: −0.6 points',
	caption:
		'Change in accuracy from the plain note, averaged over the 39 biased cases. The note’s wording is shortened.',
};
