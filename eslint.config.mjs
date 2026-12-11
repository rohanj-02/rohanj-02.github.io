import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const config = [
	...nextVitals,
	...nextTs,
	prettier,
	{
		rules: {
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_' },
			],
			'no-console': ['error', { allow: ['warn', 'error'] }],
		},
	},
	{
		ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'],
	},
];

export default config;
