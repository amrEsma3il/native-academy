#!/usr/bin/env node
// Minimal static server for dist/, used by the Playwright tests. It resolves
// folders to index.html like GitHub Pages and Cloudflare Pages do.
//   node scripts/serve-dist.mjs [port]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const port = Number(process.argv[2] ?? 4330);
const root = join(process.cwd(), 'dist');
const types = {
	'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
	'.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff',
	'.xml': 'application/xml', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8',
};
createServer((req, res) => {
	const url = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
	let file = normalize(join(root, url));
	if (!file.startsWith(root)) return void res.writeHead(403).end();
	if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
	if (!existsSync(file)) {
		res.writeHead(404, { 'content-type': types['.html'] });
		return void res.end(existsSync(join(root, '404.html')) ? readFileSync(join(root, '404.html')) : 'Not found');
	}
	res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
	res.end(readFileSync(file));
}).listen(port, () => console.log(`serving dist/ on http://localhost:${port}`));
