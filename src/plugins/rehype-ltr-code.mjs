// Keeps code and Latin tokens LTR inside RTL pages.
// 1. Every <pre>, inline <code> and <kbd> gets dir="ltr". The HTML `dir`
//    attribute also isolates the run from the surrounding Arabic text, so
//    identifiers like `onCreate()` never get reordered.
// 2. In prose, numbers with Latin units and platform versions ("60 Hz",
//    "API 31") are wrapped in <bdi dir="ltr"> (see ltr-tokens.mjs).
// Expressive Code renders later and sets its own dir (astro.config.mjs).
// scripts/check-all.mjs (rtl) verifies the result in dist/ar.
import { visit, SKIP } from 'unist-util-visit';
import { splitLtr } from './ltr-tokens.mjs';

const NO_TOUCH = new Set(['pre', 'code', 'kbd', 'script', 'style', 'bdi', 'svg', 'textarea']);

export default function rehypeLtrCode() {
	return (tree) => {
		visit(tree, 'element', (node) => {
			if (node.tagName === 'pre' || node.tagName === 'code' || node.tagName === 'kbd') {
				node.properties = node.properties || {};
				node.properties.dir = 'ltr';
			}
		});
		visit(tree, (node, index, parent) => {
			if (node.type === 'element' && NO_TOUCH.has(node.tagName)) return SKIP;
			if (node.type !== 'text' || !parent || index === undefined) return;
			const parts = splitLtr(node.value);
			if (!parts.some((p) => p.ltr)) return;
			const replacement = parts.map((p) =>
				p.ltr
					? { type: 'element', tagName: 'bdi', properties: { dir: 'ltr' }, children: [{ type: 'text', value: p.text }] }
					: { type: 'text', value: p.text },
			);
			parent.children.splice(index, 1, ...replacement);
			return [SKIP, index + replacement.length];
		});
	};
}
