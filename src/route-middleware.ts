import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Hero action links in front matter are root-relative ("/en/roadmap/") and
// Starlight does not add the site base to them. Prefix it here so the home
// page also works under a GitHub Pages project path. No-op when BASE is "/".
export const onRequest = defineRouteMiddleware((context) => {
	const prefix = import.meta.env.BASE_URL.replace(/\/+$/, '');
	if (!prefix) return;
	const hero = context.locals.starlightRoute.entry.data.hero;
	if (!hero?.actions) return;
	for (const action of hero.actions) {
		if (typeof action.link === 'string' && action.link.startsWith('/') && !action.link.startsWith(prefix + '/')) {
			action.link = prefix + action.link;
		}
	}
});
