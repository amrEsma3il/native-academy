# Deploy

The site is static (`dist/`) and works offline once loaded. It is local-only today: `_study/` is excluded from the app repo, so nothing here is versioned. To deploy, first move this folder into its own repository (that also gives it a backup).

## Build settings

- Node 24 (tested with 24.21.0), npm 11.
- Install: `npm ci` (uses package-lock.json; the versions are already pinned, see DECISIONS D-002).
- Build: `npm run build`, output `dist/`.
- Environment:
  - `SITE`: the full origin, e.g. `https://<user>.github.io` or `https://native-academy.pages.dev`.
  - `BASE`: the path prefix. `/` for a custom domain or Cloudflare Pages; `/<repo-name>/` for a GitHub Pages project site.
- After changing `BASE`, run `npm run check:content`: the `links` check verifies every internal link and asset against `BASE`.

## GitHub Pages

1. Create a repository and push this folder's contents to it (without `node_modules`, `dist`, `.astro`, `test-results`; `.gitignore` already lists them).
2. In the repository settings, under Pages, set Source to "GitHub Actions".
3. Add a workflow that runs `npm ci`, then `SITE=https://<user>.github.io BASE=/<repo>/ npm run build`, uploads `dist/` with `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. The official Astro guide has a complete workflow: https://docs.astro.build/en/guides/deploy/github/

## Cloudflare Pages

1. Connect the repository in the Cloudflare dashboard (Workers & Pages → Create → Pages).
2. Build command: `npm run build`. Output directory: `dist`. Environment variables: `SITE=https://<project>.pages.dev`, `BASE=/`, `NODE_VERSION=24`.
3. Astro's guide: https://docs.astro.build/en/guides/deploy/cloudflare/

## Before every deploy

`npm run check` must pass (types, build, content checks, E2E). Search is built by Pagefind during `astro build` and needs no server.
