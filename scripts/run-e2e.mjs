#!/usr/bin/env node
// Runs the Playwright tests against dist/. If no Chromium is installed, it
// prints a loud warning and exits 0, so `npm run check` still reports the
// other checks. Install the browser with: npx playwright install chromium
//   node scripts/run-e2e.mjs                 (site + search tests)
//   node scripts/run-e2e.mjs --screenshots   (also capture screenshots)
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { chromium } from '@playwright/test';

if (!existsSync(chromium.executablePath())) {
	console.warn('\n⚠⚠⚠ Playwright Chromium is not installed: E2E tests, search tests and screenshots were SKIPPED.');
	console.warn('⚠⚠⚠ Run `npx playwright install chromium`, then `npm run test:e2e`.\n');
	process.exit(0);
}
const screenshots = process.argv.includes('--screenshots');
for (const f of existsSync('test-results') ? readdirSync('test-results') : []) if (f.startsWith('search-report-')) rmSync(`test-results/${f}`);
const run = spawnSync('npx', ['playwright', 'test'], {
	stdio: 'inherit',
	env: { ...process.env, ...(screenshots ? { SCREENSHOTS: '1' } : {}) },
});

// Merge the per-worker search reports into one summary.
const merged = { en: [], ar: [] };
for (const f of existsSync('test-results') ? readdirSync('test-results') : []) {
	if (!f.startsWith('search-report-')) continue;
	const r = JSON.parse(readFileSync(`test-results/${f}`, 'utf8'));
	for (const l of ['en', 'ar']) merged[l].push(...r[l]);
}
console.log('\nSearch report (query → results, first hit):');
for (const l of ['en', 'ar']) {
	for (const r of merged[l].sort((a, b) => Number(b.required) - Number(a.required))) {
		console.log(`  ${l} ${r.required ? 'required' : 'probe   '} "${r.query}" → ${r.results}${r.firstHit ? `, ${r.firstHit}` : ''}`);
	}
}
process.exit(run.status ?? 1);
