import { expect, test, type Page } from '@playwright/test';

const LESSON = 'fundamentals/app-startup-first-frame/';
const PAGES = ['', LESSON, 'compare/', 'roadmap/', 'progress/', 'glossary/', 'timeline/'];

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

test('code, diagrams and identifiers stay LTR on Arabic pages', async ({ page }) => {
	await page.goto(`/ar/${LESSON}`);
	await page.waitForSelector('.na-mermaid[data-rendered="true"]');
	const dirs = await page.evaluate(() => {
		const pick = (sel: string) => [...document.querySelectorAll(sel)].map((el) => getComputedStyle(el).direction);
		return {
			pre: pick('.sl-markdown-content pre'),
			code: pick('.sl-markdown-content code'),
			mermaid: pick('.na-mermaid [data-mermaid-canvas]'),
			svg: pick('.na-figure-canvas'),
		};
	});
	for (const [kind, list] of Object.entries(dirs)) {
		expect(list.length, `${kind} elements found`).toBeGreaterThan(0);
		expect(new Set(list), `${kind} direction`).toEqual(new Set(['ltr']));
	}
});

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

for (const width of [390, 1280]) {
	for (const locale of ['ar', 'en']) {
		test(`no horizontal page scroll at ${width}px (${locale})`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			for (const path of PAGES) {
				await page.goto(`/${locale}/${path}`);
				await page.waitForLoadState('networkidle');
				// Mermaid briefly adds a measuring element to <body> while it renders.
				if (await page.locator('.na-mermaid').count()) await page.waitForSelector('.na-mermaid[data-rendered="true"]');
				const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
				expect(scroll, `/${locale}/${path}`).toBeLessThanOrEqual(client);
			}
		});
	}
}
