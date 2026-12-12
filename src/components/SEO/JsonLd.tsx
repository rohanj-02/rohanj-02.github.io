import Head from 'next/head';
import { JsonLdObject } from '@/lib/schema';

export default function JsonLd({ data }: { data: JsonLdObject }) {
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return (
		<Head>
			<script
				key="json-ld"
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: json }}
			/>
		</Head>
	);
}
