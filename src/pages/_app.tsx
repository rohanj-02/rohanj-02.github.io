import '../../styles/globals.css';
import type { AppProps } from 'next/app';
import { MotionConfig } from 'motion/react';
import Layout from '@/components/Layout/layout';

export default function MyApp({ Component, pageProps }: AppProps) {
	return (
		<MotionConfig reducedMotion="user">
			<Layout>
				<Component {...pageProps} />
			</Layout>
		</MotionConfig>
	);
}
