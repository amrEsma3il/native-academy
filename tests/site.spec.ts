import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

// The reference lesson used by the interaction tests (7 quiz questions, a core-1 task, both widgets).
const LESSON = 'fundamentals/app-startup-first-frame/';

/** Every published lesson, read from CONTENT_MAP.md (generated from curriculum.yaml), as "folder/slug/". */
function publishedLessons(): string[] {
	const lessons: string[] = [];
	let folder = '';
	for (const line of readFileSync('CONTENT_MAP.md', 'utf8').split('\n')) {
		const part = /^## .*\(`([^`/]+)\/`/.exec(line);
		if (part) folder = part[1];
		const row = /^\| [A-Z]\d+ \| `([^`]+)` \|.*\| done \|$/.exec(line);
		if (row && folder) lessons.push(`${folder}/${row[1]}/`);
	}
	return lessons;
}
const LESSONS = publishedLessons();
if (LESSONS.length === 0) throw new Error('CONTENT_MAP.md lists no published lessons');
if (!LESSONS.includes(LESSON)) throw new Error('CONTENT_MAP.md does not list the reference lesson');
const PAGES = ['', ...LESSONS, 'compare/', 'roadmap/', 'progress/', 'glossary/', 'timeline/'];

function collectErrors(page: Page): string[] {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(e.message));
	page.on('console', (m) => {
		if (m.type() === 'error') errors.push(m.text());
	});
	return errors;
}

for (const locale of ['ar', 'en'] as const) {
	for (const path of PAGES) {
		test(`${locale}/${path} renders without errors`, async ({ page }) => {
			const errors = collectErrors(page);
			await page.goto(`/${locale}/${path}`);
			await expect(page.locator('html')).toHaveAttribute('lang', locale);
			await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
			await page.waitForLoadState('networkidle');
			expect(errors).toEqual([]);
		});
	}
}

for (const lesson of LESSONS) {
	test(`code, diagrams and identifiers stay LTR on ar/${lesson}`, async ({ page }) => {
		await page.goto(`/ar/${lesson}`);
		if (await page.locator('.na-mermaid').count()) await page.waitForFunction(() => document.querySelectorAll('.na-mermaid').length > 0 && document.querySelectorAll('.na-mermaid:not([data-rendered="true"])').length === 0);
		const dirs = await page.evaluate(() => {
			const pick = (sel: string) => [...document.querySelectorAll(sel)].map((el) => getComputedStyle(el).direction);
			return {
				pre: pick('.sl-markdown-content pre'),
				code: pick('.sl-markdown-content code'),
				mermaid: pick('.na-mermaid [data-mermaid-canvas]'),
				svg: pick('.na-figure-canvas'),
			};
		});
		// Every lesson has code blocks; diagrams and figures are checked wherever a lesson has them.
		expect(dirs.pre.length, 'pre elements found').toBeGreaterThan(0);
		expect(dirs.code.length, 'code elements found').toBeGreaterThan(0);
		for (const [kind, list] of Object.entries(dirs)) expect(new Set(list), `${kind} direction`).toEqual(new Set(list.map(() => 'ltr')));
	});
}

test('language switcher keeps the same page and the choice is remembered', async ({ page }) => {
	await page.goto(`/en/${LESSON}`);
	await page.locator('starlight-lang-select select').first().selectOption({ label: 'العربية' });
	await expect(page).toHaveURL(new RegExp(`/ar/${LESSON}$`));
	await page.goto('/');
	await expect(page).toHaveURL(/\/ar\/$/);
	await page.goto(`/ar/${LESSON}`);
	await page.locator('starlight-lang-select select').first().selectOption({ label: 'English' });
	await expect(page).toHaveURL(new RegExp(`/en/${LESSON}$`));
	await page.goto('/');
	await expect(page).toHaveURL(/\/en\/$/);
});

test('lesson completion, tasks and quiz score are saved', async ({ page }) => {
	await page.goto(`/en/${LESSON}`);
	const done = page.locator('na-lesson-complete button');
	await done.click();
	await expect(done).toHaveAttribute('aria-pressed', 'true');
	await page.locator('#task-core-1 input[type="checkbox"]').check();
	// Answer every question correctly.
	for (const q of await page.locator('.na-question').all()) {
		const answer = await q.getAttribute('data-answer');
		await q.locator(`input[value="${answer}"]`).check();
	}
	await page.locator('na-quiz [data-check]').click();
	await expect(page.locator('.na-question[data-result="correct"]')).toHaveCount(7);
	await page.reload();
	await expect(page.locator('na-lesson-complete button')).toHaveAttribute('aria-pressed', 'true');
	await expect(page.locator('#task-core-1 input[type="checkbox"]')).toBeChecked();
	await page.goto('/en/progress/');
	await expect(page.locator('main')).toContainText('7 / 7');
	await expect(page.locator('.storage-off')).toBeHidden();
});

test('widgets respond to input', async ({ page }) => {
	await page.goto(`/ar/${LESSON}`);
	const stepper = page.locator('na-lifecycle-stepper');
	const before = await stepper.innerText();
	await stepper.locator('button').last().click();
	expect(await stepper.innerText()).not.toEqual(before);
	const timeline = page.locator('na-main-thread-timeline');
	await timeline.locator('input[type="range"]').fill('6000');
	await expect(timeline).toContainText('ANR');
});

for (const width of [320, 390, 1280]) {
	for (const locale of ['ar', 'en']) {
		for (const path of PAGES) {
			test(`no horizontal page scroll at ${width}px: ${locale}/${path}`, async ({ page }) => {
				await page.setViewportSize({ width, height: 900 });
				await page.goto(`/${locale}/${path}`);
				await page.waitForLoadState('networkidle');
				// Mermaid briefly adds a measuring element to <body> while it renders.
				if (await page.locator('.na-mermaid').count()) await page.waitForFunction(() => document.querySelectorAll('.na-mermaid').length > 0 && document.querySelectorAll('.na-mermaid:not([data-rendered="true"])').length === 0);
				const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
				expect(scroll, `/${locale}/${path}`).toBeLessThanOrEqual(client);
			});
		}
	}
}
