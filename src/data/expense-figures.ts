// What the three expense extractor figures show. The purchase and the payment are made-up
// examples; the tier counts are the cross-validation results in the public repo's README.

export const merge = {
	statement: { text: 'AMZN MKTP US*2K4LM', amount: '$34.99' },
	emails: [
		'Email: order confirmed, $34.99',
		'Email: your desk lamp has shipped',
		'Card alert: you spent $34.99',
	],
	link: 'all the same purchase',
	expense: { label: '1 expense: desk lamp', amount: '$34.99' },
};

export const trace = {
	row: { date: 'Jun 23', text: 'VENMO PAYMENT 1048', amount: '$64.00' },
	steps: [
		'Searches past expenses for “Venmo”',
		'Searches past expenses for $64.00',
		'Searches emails for $64.00',
	],
	email: {
		title: 'Concert tickets, Jun 19',
		body: '“Got all four seats! Your share is $64.00, just Venmo me.”',
	},
	suggestion: 'Concerts',
	caption: 'How the agent works out one unclear row. Made-up example.',
};

export const tiers = {
	total: 189,
	/** Rows right so far, tier by tier. */
	steps: [
		{ label: 'Fixed rules', right: 25 },
		{ label: '+ full categorizer', right: 131 },
		{ label: '+ local agent', right: 160 },
	],
	caption:
		'Each dot is one of the 189 cross-validation rows; the 29 hollow ones are still not right. This is the better of the two runs, and these scores are optimistic.',
};
