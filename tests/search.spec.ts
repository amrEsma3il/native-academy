import { expect, test } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';

// Search must find the reference lesson for these queries. The extra
// "probe" queries are reported, not asserted: they show how Pagefind handles
// Arabic spelling variants (hamza, ta marbuta, tashkeel) and mixed text.
const required = {
	en: ['Zygote', 'first frame', 'splash screen', 'main thread', 'cold start'],
	ar: ['الخيط الرئيسي', 'شاشة البداية', 'أول إطار', 'البدء البارد', 'Zygote'],
};
const probes = {
	en: ['startup', 'TTID', 'watchdog', 'Cubit'],
	ar: ['اول اطار', 'شاشه البدايه', 'الخيوط', 'إطارات', 'بدء', 'الـ Activity', 'دورة حياة'],
};

const report: Record<string, { query: string; results: number; firstHit: string; required: boolean }[]> = { en: [], ar: [] };

async function search(page: import('@playwright/test').Page, locale: string, query: string) {
	await page.goto(`/${locale}/`);
	await page.locator('site-search button[data-open-modal]').first().click();
	const input = page.locator('.pagefind-ui__search-input');
	await input.fill(query);
	const results = page.locator('.pagefind-ui__result');
	const message = page.locator('.pagefind-ui__message');
	await expect(message).toBeVisible({ timeout: 10_000 });
	// Wait for the first result when there is one (a loaded machine is slow), then let the list settle.
	await results.first().waitFor({ timeout: 5_000 }).catch(() => {});
	await page.waitForTimeout(400);
	const count = await results.count();
	const firstHit = count ? ((await results.first().locator('.pagefind-ui__result-link').first().getAttribute('href')) ?? '') : '';
	return { count, firstHit };
}

for (const locale of ['en', 'ar'] as const) {
	for (const query of required[locale]) {
		test(`search ${locale}: "${query}" finds the startup lesson`, async ({ page }) => {
			const { count, firstHit } = await search(page, locale, query);
			report[locale].push({ query, results: count, firstHit, required: true });
			expect(count).toBeGreaterThan(0);
			// Pagefind fills result cards one by one; poll instead of reading the list once (D-046).
			await expect
				.poll(
					async () => {
						const hrefs = await page.locator('.pagefind-ui__result-link').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
						return hrefs.some((h) => h?.includes(`/${locale}/fundamentals/app-startup-first-frame/`));
					},
					{ timeout: 10_000 },
				)
				.toBe(true);
		});
	}
	for (const query of probes[locale]) {
		test(`search ${locale} probe: "${query}"`, async ({ page }) => {
			const { count, firstHit } = await search(page, locale, query);
			report[locale].push({ query, results: count, firstHit, required: false });
			const hrefs = await page.locator('.pagefind-ui__result-link').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
			// Results never cross locales.
			for (const h of hrefs) expect(h).toContain(`/${locale}/`);
		});
	}
}

test.afterAll(() => {
	mkdirSync('test-results', { recursive: true });
	const file = `test-results/search-report-${process.pid}.json`;
	writeFileSync(file, JSON.stringify(report, null, 2));
});
