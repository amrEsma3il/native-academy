#!/usr/bin/env node
// Content checks that run after `astro build`. Each check prints its findings;
// the script exits 1 if any check failed. Run from the project root:
//   node scripts/check-all.mjs            (all checks)
//   node scripts/check-all.mjs parity rtl (only some)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { parse } from 'yaml';
import { renderContentMap } from './content-map.mjs';

const ROOT = process.cwd();
const DOCS = join(ROOT, 'src/content/docs');
const DIST = join(ROOT, 'dist');
const LOCALES = ['ar', 'en'];
const today = new Date().toISOString().slice(0, 10);

// ---------- helpers ----------
function walk(dir, filter = () => true) {
	if (!existsSync(dir)) return [];
	return readdirSync(dir).flatMap((name) => {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) return name === 'node_modules' ? [] : walk(p, filter);
		return filter(p) ? [p] : [];
	});
}
const readYaml = (p) => parse(readFileSync(join(ROOT, p), 'utf8'));
function readYamlDir(dir) {
	return readdirSync(join(ROOT, dir))
		.filter((f) => f.endsWith('.yaml'))
		.sort()
		.flatMap((f) => readYaml(join(dir, f)));
}
function splitFrontMatter(text) {
	const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
	if (!m) return { data: {}, body: text };
	return { data: parse(m[1]) ?? {}, body: m[2] };
}
/** The body without fenced code and without template literals passed to components. */
function proseOnly(body) {
	return body.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`]*`/g, '');
}
function headings(body) {
	return body
		.replace(/^```[\s\S]*?^```/gm, '')
		.split('\n')
		.filter((l) => /^#{1,6} /.test(l))
		.map((l) => l.match(/^#+/)[0].length);
}
const ids = (body, tag) => [...body.matchAll(new RegExp(`<${tag}\\b[^>]*?\\bid="([^"]+)"`, 'g'))].map((m) => m[1]);
const WIDGETS = ['LifecycleStepper', 'MainThreadTimeline', 'RecomposeVsRebuild', 'ConstraintsPlayground'];
const fmtDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- shared data ----------
const curriculum = readYaml('src/data/curriculum.yaml');
const lessons = curriculum.parts.flatMap((p) => p.lessons.map((l) => ({ ...l, id: `${p.folder}/${l.slug}`, part: p.id })));
const lessonById = new Map(lessons.map((l) => [l.id, l]));
const concepts = readYamlDir('src/data/concepts');
const conceptIds = new Set(concepts.map((c) => c.id));
const milestones = readYaml('src/data/milestones.yaml');
const milestoneIds = new Set(milestones.map((m) => m.id));

/** All MDX/MD pages per locale, keyed by path relative to the locale folder. */
function pages(locale) {
	const base = join(DOCS, locale);
	return new Map(
		walk(base, (p) => /\.mdx?$/.test(p)).map((p) => {
			const { data, body } = splitFrontMatter(readFileSync(p, 'utf8'));
			return [relative(base, p).replace(/\.mdx?$/, ''), { path: relative(ROOT, p), data, body }];
		}),
	);
}
const byLocale = Object.fromEntries(LOCALES.map((l) => [l, pages(l)]));

// ---------- checks ----------
const checks = {
	parity() {
		const errs = [];
		const [ar, en] = [byLocale.ar, byLocale.en];
		for (const k of ar.keys()) if (!en.has(k)) errs.push(`only in ar: ${k}`);
		for (const k of en.keys()) if (!ar.has(k)) errs.push(`only in en: ${k}`);
		for (const [k, a] of ar) {
			const e = en.get(k);
			if (!e) continue;
			if (!eq(headings(a.body), headings(e.body))) errs.push(`${k}: heading levels differ\n    ar ${headings(a.body).join('')}\n    en ${headings(e.body).join('')}`);
			for (const tag of ['Task', 'Question', ...WIDGETS]) {
				if (!eq(ids(a.body, tag), ids(e.body, tag))) errs.push(`${k}: <${tag}> ids differ (ar ${ids(a.body, tag)} / en ${ids(e.body, tag)})`);
			}
			for (const comp of ['ConceptTable', 'RepoSnapshot', 'Mermaid', 'Tabs', 'TabItem', 'Callout', 'Hint', 'Solution', 'Criteria', 'FeedsInto', 'StartupStacks']) {
				const n = (s) => (s.match(new RegExp(`<${comp}\\b`, 'g')) ?? []).length;
				if (n(a.body) !== n(e.body)) errs.push(`${k}: <${comp}> count differs (ar ${n(a.body)} / en ${n(e.body)})`);
			}
			const answers = (s) => [...s.matchAll(/answer=\{(\d+)\}/g)].map((m) => m[1]);
			if (!eq(answers(a.body), answers(e.body))) errs.push(`${k}: quiz answers differ`);
			const codes = (s) => (s.match(/^```[\s\S]*?^```/gm) ?? []).map((c) => c.replace(/^```(\w+).*$/m, '```$1'));
			if (!eq(codes(a.body), codes(e.body))) errs.push(`${k}: code blocks differ between locales`);
			for (const f of ['kind', 'level', 'timeMinutes', 'prerequisites', 'status', 'appliesTo', 'verified_on', 'concepts', 'feedsInto', 'draft', 'template']) {
				if (!eq(a.data[f], e.data[f])) errs.push(`${k}: front-matter "${f}" differs`);
			}
		}
		return errs;
	},

	frontmatter() {
		const errs = [];
		for (const locale of LOCALES) {
			for (const [k, p] of byLocale[locale]) {
				const d = p.data;
				if (!d.title || !d.description) errs.push(`${p.path}: title and description are required`);
				if (d.kind !== 'lesson') continue;
				const l = lessonById.get(k);
				if (!l) {
					errs.push(`${p.path}: lesson "${k}" is not in curriculum.yaml`);
					continue;
				}
				if (l.status !== 'done') errs.push(`${p.path}: curriculum status is "${l.status}", expected "done" for a published lesson`);
				if (d.level !== l.level) errs.push(`${p.path}: level ${d.level} ≠ curriculum ${l.level}`);
				if (d.timeMinutes !== l.timeMinutes) errs.push(`${p.path}: timeMinutes ${d.timeMinutes} ≠ curriculum ${l.timeMinutes}`);
				if (!eq(d.prerequisites ?? [], l.prerequisites ?? [])) errs.push(`${p.path}: prerequisites differ from curriculum.yaml`);
				for (const pre of d.prerequisites ?? []) if (!lessonById.has(pre)) errs.push(`${p.path}: unknown prerequisite ${pre}`);
				for (const c of d.concepts ?? []) if (!conceptIds.has(c)) errs.push(`${p.path}: unknown concept ${c}`);
				for (const m of d.feedsInto ?? []) if (!milestoneIds.has(m)) errs.push(`${p.path}: unknown milestone ${m}`);
				if (!d.verified_on) errs.push(`${p.path}: verified_on is required for lessons`);
				else if (fmtDate(d.verified_on) > today) errs.push(`${p.path}: verified_on ${fmtDate(d.verified_on)} is in the future`);
				if (!d.goal || !d.status || !d.appliesTo) errs.push(`${p.path}: goal, status and appliesTo are required`);
			}
		}
		return errs;
	},

	content() {
		const errs = [];
		for (const locale of LOCALES) {
			for (const [, p] of byLocale[locale]) {
				if (p.data.kind !== 'lesson') continue;
				const b = p.body;
				// Part B (languages/) compares Dart, Kotlin and Swift: Tabs use syncKey="language" and a
				// ConceptTable is optional there (D-036). Every other Part keeps the platform comparison.
				const isLanguage = p.path.includes('/languages/');
				if (!isLanguage && !/<ConceptTable\b/.test(b)) errs.push(`${p.path}: no <ConceptTable> (generated comparison)`);
				if (!new RegExp(`<Tabs\\b[^>]*syncKey="${isLanguage ? 'language' : 'platform'}"`).test(b)) errs.push(`${p.path}: no <Tabs syncKey="${isLanguage ? 'language' : 'platform'}"> code comparison`);
				if (!new RegExp(`<(Mermaid|svg|StartupStacks|${WIDGETS.join('|')})\\b|figures/`).test(b)) errs.push(`${p.path}: no visual`);
				for (const tier of ['warmup', 'core', 'challenge']) if (!new RegExp(`<Task\\b[^>]*tier="${tier}"`).test(b)) errs.push(`${p.path}: no ${tier} task`);
				for (const t of b.split('<Task ').slice(1)) {
					const block = t.split('</Task>')[0];
					const id = /id="([^"]+)"/.exec(block)?.[1];
					for (const part of ['Criteria', 'Hint', 'Solution']) if (!block.includes(`<${part}>`)) errs.push(`${p.path}: task ${id} has no <${part}>`);
				}
				const q = ids(b, 'Question').length;
				if (q < 5 || q > 8) errs.push(`${p.path}: ${q} quiz questions (need 5–8)`);
				if (!/<FeedsInto\b/.test(b)) errs.push(`${p.path}: no <FeedsInto>`);
				if (!/^## .+\n+(- \[.+\]\(https:\/\/.+\)\n?)+/m.test(b)) errs.push(`${p.path}: no further-reading list of links`);
				const h2 = (b.match(/^## /gm) ?? []).length;
				if (h2 < 10) errs.push(`${p.path}: only ${h2} sections; the lesson template has 10 headed sections after the header`);
			}
		}
		return errs;
	},

	placeholders() {
		const errs = [];
		// The Arabic words must stand alone: "تقريبًا" (approximately) contains "قريبًا" (soon) and is not a placeholder (D-022).
		const bad = /\bTODO\b|\bFIXME\b|\bTBD\b|lorem ipsum|\blorem\b|coming soon|(?<![\u0600-\u06FF])(?:قريبًا|قريبا)(?![\u0600-\u06FF])|سيُضاف لاحقًا/i;
		const files = [...walk(join(ROOT, 'src/content')), ...walk(join(ROOT, 'src/data'))];
		for (const f of files) {
			readFileSync(f, 'utf8')
				.split('\n')
				.forEach((line, i) => {
					if (bad.test(line) || /^\s*(…|\.\.\.)\s*$/.test(line)) errs.push(`${relative(ROOT, f)}:${i + 1}: ${line.trim().slice(0, 80)}`);
				});
		}
		return errs;
	},

	links() {
		const errs = [];
		if (!existsSync(DIST)) return ['dist/ does not exist: run `npm run build` first'];
		const base = (process.env.BASE || '/').replace(/\/?$/, '/');
		for (const file of walk(DIST, (p) => p.endsWith('.html'))) {
			const html = readFileSync(file, 'utf8');
			for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
				let url = m[1];
				if (/^(https?:|mailto:|data:|javascript:|#|\/\/)/.test(url)) continue;
				url = url.split('#')[0].split('?')[0];
				if (!url) continue;
				let target;
				if (url.startsWith('/')) {
					if (!url.startsWith(base)) {
						errs.push(`${relative(DIST, file)}: link outside base ${base}: ${m[1]}`);
						continue;
					}
					target = join(DIST, url.slice(base.length));
				} else target = join(dirname(file), url);
				const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
				if (!ok) errs.push(`${relative(DIST, file)}: broken link ${m[1]}`);
			}
		}
		return errs;
	},

	rtl() {
		const errs = [];
		const arDir = join(DIST, 'ar');
		if (!existsSync(arDir)) return ['dist/ar does not exist: run `npm run build` first'];
		const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'path', 'rect', 'circle', 'line', 'polyline', 'polygon', 'ellipse', 'use', 'stop']);
		const MUST = (tag, attrs) => ['pre', 'code', 'kbd', 'samp'].includes(tag) || /class="[^"]*\b(expressive-code|na-mermaid-canvas)\b/.test(attrs) || /data-mermaid-canvas/.test(attrs);
		for (const file of walk(arDir, (p) => p.endsWith('.html'))) {
			const html = readFileSync(file, 'utf8')
				.replace(/<!--[\s\S]*?-->/g, '')
				.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
			if (!/<html[^>]*\bdir="rtl"/.test(html)) errs.push(`${relative(DIST, file)}: <html> is not dir="rtl"`);
			const stack = [];
			let bad = 0;
			for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g)) {
				const [, close, rawTag, attrs, selfClose] = m;
				const tag = rawTag.toLowerCase();
				if (close) {
					const i = stack.map((s) => s.tag).lastIndexOf(tag);
					if (i >= 0) stack.length = i;
					continue;
				}
				const ltr = /\bdir="ltr"/.test(attrs);
				const inherited = stack.length ? stack[stack.length - 1].ltr : false;
				if (MUST(tag, attrs) && !ltr && !inherited) {
					// kbd inside Starlight's search button holds a shortcut hint; it is LTR by content.
					if (tag === 'kbd') continue;
					bad++;
					if (bad <= 5) errs.push(`${relative(DIST, file)}: <${tag}${attrs.slice(0, 60)}> has no LTR direction`);
				}
				if (!VOID.has(tag) && !selfClose) stack.push({ tag, ltr: ltr || (inherited && !/\bdir="rtl"/.test(attrs)) });
			}
			if (bad > 5) errs.push(`${relative(DIST, file)}: … ${bad - 5} more`);
		}
		const css = readFileSync(join(ROOT, 'src/styles/theme.css'), 'utf8');
		if (/\b(margin|padding)-(left|right)\b|\b(left|right):|text-align:\s*(left|right)/.test(css)) errs.push('src/styles/theme.css: physical left/right properties; use logical properties');
		return errs;
	},

	data() {
		const errs = [];
		const dup = (list, name) => {
			const seen = new Set();
			for (const x of list) {
				if (seen.has(x.id)) errs.push(`${name}: duplicate id ${x.id}`);
				seen.add(x.id);
			}
		};
		dup(concepts, 'concepts');
		if (concepts.length < 40) errs.push(`concepts: ${concepts.length} entries, need at least 40`);
		for (const c of concepts) {
			if (!lessonById.has(c.lessonSlug)) errs.push(`concepts/${c.id}: lessonSlug ${c.lessonSlug} not in curriculum.yaml`);
			if (!c.verified_on) errs.push(`concepts/${c.id}: no verified_on`);
			if (!Array.isArray(c.sources) || c.sources.length === 0) errs.push(`concepts/${c.id}: no sources`);
			for (const f of ['flutter', 'android', 'ios', 'notes_en', 'notes_ar']) if (!c[f]) errs.push(`concepts/${c.id}: missing ${f}`);
			// `repo` may list several paths ("a, b") and a note in parentheses.
			for (const path of (c.repo ?? '').split(',').map((s) => s.replace(/\(.*\)/, '').trim()).filter(Boolean)) {
				if (!existsSync(join(ROOT, '../..', path))) errs.push(`concepts/${c.id}: repo path ${path} does not exist in the app repo`);
			}
		}
		const glossary = readYaml('src/data/glossary.yaml');
		dup(glossary.map((g) => ({ ...g, id: g.term })), 'glossary');
		for (const g of glossary) if (g.lessonSlug && !lessonById.has(g.lessonSlug)) errs.push(`glossary/${g.term}: lessonSlug ${g.lessonSlug} not in curriculum.yaml`);
		const timeline = readYaml('src/data/timeline.yaml');
		dup(timeline, 'timeline');
		for (const t of timeline) if (!t.source || !t.verified_on) errs.push(`timeline/${t.id}: needs source and verified_on`);
		dup(milestones, 'milestones');
		for (const m of milestones) if (!lessonById.has(m.slug)) errs.push(`milestones/${m.id}: ${m.slug} not in curriculum.yaml`);
		dup(lessons, 'curriculum');
		for (const l of lessons) for (const p of l.prerequisites ?? []) if (!lessonById.has(p)) errs.push(`curriculum/${l.id}: unknown prerequisite ${p}`);
		return errs;
	},

	contentmap() {
		const errs = [];
		for (const l of lessons) {
			for (const locale of LOCALES) {
				const has = byLocale[locale].has(l.id);
				if (l.status === 'done' && !has) errs.push(`${l.id} is done but src/content/docs/${locale}/${l.id}.mdx is missing`);
				if (l.status !== 'done' && has) errs.push(`${l.id} is "${l.status}" but has a ${locale} page (only done lessons are published)`);
			}
		}
		const mapPath = join(ROOT, 'CONTENT_MAP.md');
		if (!existsSync(mapPath)) errs.push('CONTENT_MAP.md is missing: run `npm run content-map`');
		else if (readFileSync(mapPath, 'utf8') !== renderContentMap(curriculum)) errs.push('CONTENT_MAP.md is out of date: run `npm run content-map`');
		return errs;
	},

	bidi() {
		const errs = [];
		const BIDI = new RegExp("[" + "\\u200E\\u200F\\u202A-\\u202E\\u2066-\\u2069\\u061C" + "]", "g");
		const files = [
			...walk(join(ROOT, 'src')),
			...walk(join(ROOT, 'research')),
			...walk(join(ROOT, 'scripts')),
			...walk(join(ROOT, 'tests')),
			...readdirSync(ROOT).filter((f) => f.endsWith('.md')).map((f) => join(ROOT, f)),
		].filter((f) => /\.(mdx?|ya?ml|astro|ts|mjs|js|json|css)$/.test(f));
		for (const f of files) {
			const text = readFileSync(f, 'utf8');
			text.split('\n').forEach((line, i) => {
				const hits = line.match(BIDI);
				if (hits) errs.push(`${relative(ROOT, f)}:${i + 1}: ${hits.length} bidi control character(s) ${[...new Set(hits)].map((h) => 'U+' + h.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ')}`);
			});
			if (/[؀-ۿ]/.test(text) && text !== text.normalize('NFC')) errs.push(`${relative(ROOT, f)}: Arabic text is not NFC-normalized`);
		}
		return errs;
	},
};

// ---------- run ----------
const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(checks);
let failed = 0;
for (const name of names) {
	if (!checks[name]) {
		console.error(`unknown check: ${name}`);
		process.exit(2);
	}
	const errs = checks[name]();
	if (errs.length) {
		failed++;
		console.log(`✗ ${name} (${errs.length})`);
		for (const e of errs) console.log(`  - ${e}`);
	} else console.log(`✓ ${name}`);
}
console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${names.length} checks passed.`);
process.exit(failed ? 1 : 0);
