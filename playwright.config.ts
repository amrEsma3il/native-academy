import { defineConfig, devices } from '@playwright/test';

// Tests run against the built site (`astro preview` serves dist/).
const PORT = 4330;

export default defineConfig({
	testDir: 'tests',
	outputDir: 'test-results/artifacts',
	reporter: [['list']],
	fullyParallel: true,
	retries: 0,
	use: {
		baseURL: `http://localhost:${PORT}`,
		...devices['Desktop Chrome'],
		// Full Chromium in headless mode (no separate headless-shell download).
		channel: 'chromium',
	},
	webServer: {
		command: `node scripts/serve-dist.mjs ${PORT}`,
		url: `http://localhost:${PORT}/ar/`,
		reuseExistingServer: false,
		timeout: 60_000,
	},
});
