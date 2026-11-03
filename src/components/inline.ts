// Renders short data text (concept notes, quiz options) as safe HTML where
// `backticks` become LTR inline code. Everything else is escaped.
const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(text: string): string {
	return text
		.split(/(`[^`]+`)/g)
		.map((part) => (part.startsWith('`') && part.endsWith('`') ? `<code dir="ltr">${escape(part.slice(1, -1))}</code>` : escape(part)))
		.join('');
}

/** API names in the platform columns are always code. */
export function codeCell(text: string): string {
	return `<code dir="ltr">${escape(text)}</code>`;
}
