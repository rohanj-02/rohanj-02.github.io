import { DIAGRAMS } from './art';
import { DiagramKind } from '@/data/home';

/** Line-art method diagrams. The SVG bodies are static markup kept in art.ts. */
export default function Diagram({ kind }: { kind: DiagramKind }) {
	const d = DIAGRAMS[kind];
	return (
		<svg
			viewBox={d.viewBox}
			role="img"
			aria-labelledby={d.titleId}
			dangerouslySetInnerHTML={{ __html: d.inner }}
		/>
	);
}
