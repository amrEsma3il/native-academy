import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { readYamlEntries } from './data/load';

const status = z.enum(['stable', 'evolving', 'experimental', 'legacy']);
const date = z.coerce.date();

// Lesson front-matter. Site pages (roadmap, compare …) use kind: page and skip
// the lesson fields; scripts/check-content.mjs requires them on lessons.
const lessonFields = z.object({
	kind: z.enum(['lesson', 'page']).default('page'),
	goal: z.string().optional(),
	level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
	timeMinutes: z.number().int().positive().optional(),
	prerequisites: z.array(z.string()).default([]),
	status: status.optional(),
	appliesTo: z
		.object({
			flutter: z.string().optional(),
			dart: z.string().optional(),
			android: z.string().optional(),
			kotlin: z.string().optional(),
			compose: z.string().optional(),
			ios: z.string().optional(),
			swift: z.string().optional(),
			xcode: z.string().optional(),
		})
		.optional(),
	verified_on: date.optional(),
	concepts: z.array(z.string()).default([]),
	feedsInto: z.array(z.string()).default([]),
});

const since = z
	.object({ flutter: z.string().optional(), android: z.string().optional(), ios: z.string().optional() })
	.optional();

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: lessonFields }) }),
	concepts: defineCollection({
		loader: () => readYamlEntries('src/data/concepts', 'id'),
		schema: z.object({
			id: z.string(),
			area: z.enum(['ui', 'state', 'navigation', 'lifecycle', 'data', 'networking', 'concurrency', 'theming', 'platform', 'build', 'interop']),
			flutter: z.string(),
			android: z.string(),
			ios: z.string(),
			notes_en: z.string(),
			notes_ar: z.string(),
			since,
			status,
			lessonSlug: z.string(),
			repo: z.string().optional(),
			verify: z.array(z.enum(['flutter', 'android', 'ios', 'notes'])).default([]),
			verified_on: date,
			sources: z.array(z.url()).min(1),
		}),
	}),
	glossary: defineCollection({
		loader: () => readYamlEntries('src/data/glossary.yaml', 'term'),
		schema: z.object({ term: z.string(), ar: z.string(), en: z.string(), lessonSlug: z.string() }),
	}),
	timeline: defineCollection({
		loader: () => readYamlEntries('src/data/timeline.yaml', 'id'),
		schema: z.object({
			id: z.string(),
			date,
			platform: z.enum(['android', 'ios', 'flutter', 'shared']),
			title_en: z.string(),
			title_ar: z.string(),
			text_en: z.string(),
			text_ar: z.string(),
			source: z.url(),
			verified_on: date,
		}),
	}),
	milestones: defineCollection({
		loader: () => readYamlEntries('src/data/milestones.yaml', 'id'),
		schema: z.object({
			id: z.string(),
			slug: z.string(),
			title_en: z.string(),
			title_ar: z.string(),
			flutter_ref: z.array(z.string()),
		}),
	}),
};
