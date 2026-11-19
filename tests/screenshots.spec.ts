import { test } from '@playwright/test';

// Screenshots for review: AR and EN, 390 px and 1280 px, light and dark.
// Only runs when SCREENSHOTS=1 (npm run screenshots). Files go to
// test-results/screenshots/ (ignored by .gitignore).
test.skip(!process.env.SCREENSHOTS, 'set SCREENSHOTS=1 to capture screenshots');

const pages = {
	home: '',
	lesson: 'fundamentals/app-startup-first-frame/',
	compare: 'compare/',
	// Part A close-out: the four lessons written last, to look at the widest tables and code blocks.
	a18: 'fundamentals/localization-and-rtl/',
	a19: 'fundamentals/testing-pyramid/',
	a20: 'fundamentals/ci-basics/',
	a21: 'fundamentals/git-for-native-projects/',
	// Part B close-out: five of the widest Part B pages (code tabs, long compiler output, tables).
	b3: 'languages/kotlin-null-safety/',
	b10: 'languages/kotlin-coroutines-basics/',
	b16: 'languages/swift-protocols-generics/',
	b20: 'languages/swift-async-await-basics/',
	b23: 'languages/reading-objective-c/',
};
const isLesson = (name: string) => name === 'lesson' || /^[ab]\d+$/.test(name);
const widths = { mobile: { width: 390, height: 844 }, desktop: { width: 1280, height: 900 } };

for (const locale of ['ar', 'en']) {
	for (const [name, path] of Object.entries(pages)) {
		for (const [device, viewport] of Object.entries(widths)) {
			for (const theme of ['light', 'dark']) {
				test(`${locale} ${name} ${device} ${theme}`, async ({ page }) => {
					await page.setViewportSize(viewport);
					await page.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
					await page.emulateMedia({ colorScheme: theme as 'light' | 'dark', reducedMotion: 'reduce' });
					await page.goto(`/${locale}/${path}`);
					await page.waitForLoadState('networkidle');
					if (isLesson(name)) await page.waitForFunction(() => document.querySelectorAll('.na-mermaid').length > 0 && document.querySelectorAll('.na-mermaid:not([data-rendered="true"])').length === 0);
					await page.screenshot({ path: `test-results/screenshots/${locale}-${name}-${device}-${theme}.png`, fullPage: !isLesson(name) });
					if (isLesson(name)) {
						await page.screenshot({ path: `test-results/screenshots/${locale}-${name}-${device}-${theme}-full.png`, fullPage: true });
					}
				});
			}
		}
	}
}
