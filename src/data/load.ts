// Shared YAML readers for content collections, components and astro.config.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

// The project root. Astro runs from it (npm scripts), and bundled code moves
// away from src/, so paths are resolved from the working directory.
const root = pathToFileURL(`${process.cwd()}/`);

function readYaml(path: string): unknown {
	return parse(readFileSync(new URL(path, root), 'utf8'));
}

/** Reads one YAML list, or every *.yaml list in a folder, and keys entries by `idField`. */
export function readYamlEntries(path: string, idField: string): Array<Record<string, unknown> & { id: string }> {
	const abs = new URL(path, root);
	const files = statSync(abs).isDirectory()
		? readdirSync(abs).filter((f) => f.endsWith('.yaml')).sort().map((f) => join(path, f))
		: [path];
	return files.flatMap((file) => {
		const list = readYaml(file);
		if (!Array.isArray(list)) throw new Error(`${file}: expected a YAML list`);
		return list.map((entry) => ({ ...entry, id: String(entry[idField]) }));
	});
}

export interface CurriculumLesson {
	slug: string;
	title_en: string;
	title_ar: string;
	level: string;
	timeMinutes: number;
	prerequisites: string[];
	status: 'planned' | 'done';
}
export interface CurriculumPart {
	id: string;
	folder: string;
	title_en: string;
	title_ar: string;
	lessons: CurriculumLesson[];
}

export function readCurriculum(): CurriculumPart[] {
	return (readYaml('src/data/curriculum.yaml') as { parts: CurriculumPart[] }).parts;
}

/** Flat list of lessons with their full id ("fundamentals/app-startup-first-frame"). */
export function curriculumLessons() {
	return readCurriculum().flatMap((part) =>
		part.lessons.map((lesson) => ({ ...lesson, id: `${part.folder}/${lesson.slug}`, part })),
	);
}

export interface RepoFact {
	value: string;
	source: string;
}
export function readRepoSnapshot(): { scanned_on: string; commit: string; branch: string; facts: Record<string, RepoFact> } {
	return readYaml('src/data/repo-snapshot.yaml') as never;
}
