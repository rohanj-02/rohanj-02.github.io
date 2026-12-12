import Head from 'next/head';
import { absoluteUrl } from '@/lib/seo';

type SeoHeadProps = {
	title: string;
	description: string;
	path?: string;
};

export default function SeoHead({
	title,
	description,
	path = '',
}: SeoHeadProps) {
	const url = absoluteUrl(path);
	return (
		<Head>
			<title>{title}</title>
			<meta name="description" content={description} key="desc" />
			<link rel="canonical" href={url} key="canonical" />
			<meta property="og:title" content={title} key="ogtitle" />
			<meta property="og:description" content={description} key="ogdesc" />
			<meta property="og:url" content={url} key="ogurl" />
			<meta name="twitter:title" content={title} key="twtitle" />
			<meta name="twitter:description" content={description} key="twdesc" />
		</Head>
	);
}
