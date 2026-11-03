// Helpers shared by components: current locale, lesson id, URLs, curriculum lookup.
import type { AstroGlobal } from 'astro';
import { toLocale, type Locale } from '../i18n/ui';
import { curriculumLessons } from '../data/load';

export function localeOf(astro: AstroGlobal): Locale {
	return toLocale(astro.locals.starlightRoute?.locale ?? astro.currentLocale);
}

/** "fundamentals/app-startup-first-frame" for /ar/fundamentals/app-startup-first-frame/. */
export function lessonIdOf(astro: AstroGlobal): string {
	return astro.locals.starlightRoute.id.replace(/^(ar|en)\//, '');
}

export function pageUrl(locale: Locale, id: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${locale}/${id}/`.replace(/\/+/g, '/');
}

const lessons = curriculumLessons();
const byId = new Map(lessons.map((l) => [l.id, l]));

export function curriculumLesson(id: string) {
	return byId.get(id);
}

export function lessonTitle(id: string, locale: Locale): string {
	const lesson = byId.get(id);
	return lesson ? (locale === 'ar' ? lesson.title_ar : lesson.title_en) : id;
}

export function isPublished(id: string): boolean {
	return byId.get(id)?.status === 'done';
}

export function publishedLessons() {
	return lessons.filter((l) => l.status === 'done');
}

export { lessons as allLessons };
