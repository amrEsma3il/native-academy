// Prefixes root-relative links written in lesson Markdown ("/en/android/...")
// with the site base, so the same content works at "/" and under a GitHub
// Pages project path such as "/native-academy/". Does nothing when BASE is "/".
// Components already build their hrefs from import.meta.env.BASE_URL.
import { visit } from 'unist-util-visit';

export default function rehypeBaseLinks({ base = '/' } = {}) {
	const prefix = base.replace(/\/+$/, '');
	return (tree) => {
		if (!prefix) return;
		visit(tree, 'element', (node) => {
			if (node.tagName !== 'a') return;
			const href = node.properties && node.properties.href;
			if (typeof href !== 'string') return;
			if (!href.startsWith('/') || href.startsWith('//')) return;
			if (href === prefix || href.startsWith(prefix + '/')) return;
			node.properties.href = prefix + href;
		});
	};
}
