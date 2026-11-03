#!/usr/bin/env node
// Generates CONTENT_MAP.md from src/data/curriculum.yaml (the single source).
//   npm run content-map
// check-all.mjs (contentmap) fails if the file is out of date.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const cell = (s) => String(s).replaceAll('|', '\\|');

export function renderContentMap(curriculum) {
	const all = curriculum.parts.flatMap((p) => p.lessons);
	const done = all.filter((l) => l.status === 'done').length;
	const out = [
		'# Content map',
		'',
		'Generated from `src/data/curriculum.yaml` by `npm run content-map`. Do not edit by hand.',
		'',
		`Lessons: ${all.length} · done: ${done} · planned: ${all.length - done}.`,
		'Only `done` lessons exist under `src/content/docs/{ar,en}/`. Level, time and prerequisites of planned lessons are a first pass (DECISIONS.md D-012).',
		'',
	];
	for (const part of curriculum.parts) {
		const n = part.lessons.filter((l) => l.status === 'done').length;
		out.push(`## ${part.id}. ${part.title_en} · ${part.title_ar} (\`${part.folder}/\`, ${n}/${part.lessons.length} done)`, '');
		out.push('| # | slug | English | العربية | level | min | prerequisites | status |', '|---|---|---|---|---|---|---|---|');
		part.lessons.forEach((l, i) => {
			const pre = (l.prerequisites ?? []).map((p) => `\`${p}\``).join(', ') || '–';
			out.push(`| ${part.id}${i + 1} | \`${l.slug}\` | ${cell(l.title_en)} | ${cell(l.title_ar)} | ${l.level} | ${l.timeMinutes} | ${pre} | ${l.status} |`);
		});
		out.push('');
	}
	return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const root = process.cwd();
	const curriculum = parse(readFileSync(join(root, 'src/data/curriculum.yaml'), 'utf8'));
	writeFileSync(join(root, 'CONTENT_MAP.md'), renderContentMap(curriculum));
	console.log('CONTENT_MAP.md written');
}
