import Document, {
	DocumentContext,
	Html,
	Head,
	Main,
	NextScript,
	DocumentInitialProps,
} from 'next/document';

class MyDocument extends Document {
	static async getInitialProps(
		ctx: DocumentContext
	): Promise<DocumentInitialProps> {
		const initialProps = await Document.getInitialProps(ctx);

		return initialProps;
	}

	render() {
		return (
			<Html lang="en">
				<Head>
					{/* Marks that scripts run, before first paint, so the hero's entrance can play
					    without ever hiding the page from visitors who have JavaScript off. */}
					<script
						dangerouslySetInnerHTML={{
							__html: "document.documentElement.classList.add('js')",
						}}
					/>
				</Head>
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		);
	}
}
export default MyDocument;
