// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import rehypeLtrCode from './src/plugins/rehype-ltr-code.mjs';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

// Deploy-ready: SITE and BASE come from the environment (see DEPLOY.md).
const site = process.env.SITE || 'http://localhost:4321';
const base = process.env.BASE || '/';

// The sidebar is generated from the curriculum, so the order of lessons and the
// prev/next links come from one file. Only published (`done`) lessons appear.
/** @type {{ parts: Array<{ id: string, title_en: string, title_ar: string, folder: string, lessons: Array<{ slug: string, status: string }> }> }} */
const curriculum = parse(readFileSync(new URL('./src/data/curriculum.yaml', import.meta.url), 'utf8'));
const lessonGroups = curriculum.parts
	.map((part) => ({
		label: `${part.id}. ${part.title_en}`,
		translations: { ar: `${part.id}. ${part.title_ar}` },
		items: part.lessons
			.filter((lesson) => lesson.status === 'done')
			.map((lesson) => ({ slug: `${part.folder}/${lesson.slug}` })),
	}))
	.filter((group) => group.items.length > 0);

export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	markdown: {
		rehypePlugins: [rehypeLtrCode, [rehypeBaseLinks, { base }]],
	},
	integrations: [
		starlight({
			routeMiddleware: './src/route-middleware.ts',
			title: { en: 'Native Academy', ar: 'أكاديمية Native' },
			description: 'From Flutter to native Android and iOS, fundamentals first.',
			defaultLocale: 'ar',
			locales: {
				ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
				en: { label: 'English', lang: 'en' },
			},
			customCss: ['./src/styles/fonts.css', './src/styles/theme.css'],
			components: {
				Head: './src/overrides/Head.astro',
				PageTitle: './src/overrides/PageTitle.astro',
				Footer: './src/overrides/Footer.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				// Code is always LTR, also on Arabic pages. Expressive Code renders after
				// rehype-ltr-code runs, so it sets the direction on its own wrapper.
				plugins: [
					{
						name: 'na-ltr',
						hooks: {
							postprocessRenderedBlockGroup: ({ renderData }) => {
								renderData.groupAst.properties = { ...renderData.groupAst.properties, dir: 'ltr' };
							},
						},
					},
				],
				styleOverrides: {
					codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
					uiFontFamily: 'var(--sl-font)',
					borderRadius: '0.5rem',
				},
			},
			sidebar: [
				{
					label: 'Start here',
					translations: { ar: 'ابدأ من هنا' },
					items: [
						{ slug: 'roadmap' },
						{ slug: 'progress' },
						{ slug: 'compare' },
						{ slug: 'glossary' },
						{ slug: 'timeline' },
					],
				},
				...lessonGroups,
			],
			lastUpdated: false,
			pagination: true,
		}),
	],
});
