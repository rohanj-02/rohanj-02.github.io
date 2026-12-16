import Head from 'next/head';
import { absoluteUrl } from '@/lib/seo';

type SeoHeadProps = {
	title: string;
	description: string;
	path?: string;
	image?: string;
	imageAlt?: string;
};

export default function SeoHead({
	title,
	description,
	path = '',
	image,
	imageAlt,
}: SeoHeadProps) {
	const url = absoluteUrl(path);
	const imageUrl = image ? absoluteUrl(image) : undefined;
	const resolvedImageAlt = imageAlt ?? (image ? title : undefined);
	return (
		<Head>
			<title>{title}</title>
			<meta name="description" content={description} key="desc" />
			<link rel="canonical" href={url} key="canonical" />
			<meta property="og:title" content={title} key="ogtitle" />
			<meta property="og:description" content={description} key="ogdesc" />
			<meta property="og:url" content={url} key="ogurl" />
			{imageUrl && (
				<meta property="og:image" content={imageUrl} key="ogimage" />
			)}
			{resolvedImageAlt && (
				<meta
					property="og:image:alt"
					content={resolvedImageAlt}
					key="ogimagealt"
				/>
			)}
			<meta name="twitter:title" content={title} key="twtitle" />
			<meta name="twitter:description" content={description} key="twdesc" />
			{imageUrl && (
				<meta name="twitter:image" content={imageUrl} key="twimage" />
			)}
			{resolvedImageAlt && (
				<meta
					name="twitter:image:alt"
					content={resolvedImageAlt}
					key="twimagealt"
				/>
			)}
		</Head>
	);
}
