import { test } from '@playwright/test';

// Screenshots for review: AR and EN, 390 px and 1280 px, light and dark.
// Only runs when SCREENSHOTS=1 (npm run screenshots). Files go to
// test-results/screenshots/ (ignored by .gitignore).
test.skip(!process.env.SCREENSHOTS, 'set SCREENSHOTS=1 to capture screenshots');

const pages = { home: '', lesson: 'fundamentals/app-startup-first-frame/', compare: 'compare/' };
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
					if (name === 'lesson') await page.waitForSelector('.na-mermaid[data-rendered="true"]');
					await page.screenshot({ path: `test-results/screenshots/${locale}-${name}-${device}-${theme}.png`, fullPage: name !== 'lesson' });
					if (name === 'lesson') {
						await page.screenshot({ path: `test-results/screenshots/${locale}-${name}-${device}-${theme}-full.png`, fullPage: true });
					}
				});
			}
		}
	}
}
