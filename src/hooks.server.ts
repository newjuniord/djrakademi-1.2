import type { Handle } from '@sveltejs/kit';

export const handle: Handle = ({ event, resolve }) => {
	if (/^\/admin\/support\/?$/.test(event.url.pathname)) {
		return new Response(null, { status: 404 });
	}
	const language = event.url.searchParams.get('lang') === 'fr' ? 'fr' : 'ht';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="ht"', `<html lang="${language}"`)
	});
};
