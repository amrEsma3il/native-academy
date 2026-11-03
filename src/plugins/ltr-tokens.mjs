// Latin tokens that must read left to right inside Arabic text: a number with
// a Latin unit ("16.7 ms", "60 Hz") and a platform with its version
// ("API 31", "iOS 17+", "Flutter 3.29+"). In an RTL paragraph the bidi
// algorithm would otherwise show "ms 16.7". Shared by the rehype plugin
// (MDX prose) and NaElement (widget text).
export const LTR_TOKEN =
	/(?:\b(?:API|iOS|Android|Flutter|Dart|Swift|Kotlin|Xcode|Compose|Gradle|AGP|KGP|Java|JVM) \d+(?:\.\d+)*\+?|\d+(?:[.,]\d+)?\s?(?:ms|Hz|fps|MB|KB|GB|px|dp|pt)\b)/g;

/** Splits text into plain strings and LTR tokens. */
export function splitLtr(text) {
	const parts = [];
	let last = 0;
	for (const m of text.matchAll(LTR_TOKEN)) {
		if (m.index > last) parts.push({ text: text.slice(last, m.index), ltr: false });
		parts.push({ text: m[0], ltr: true });
		last = m.index + m[0].length;
	}
	if (last < text.length) parts.push({ text: text.slice(last), ltr: false });
	return parts;
}
