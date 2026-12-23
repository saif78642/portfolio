import { onRequest as handleContactRequest } from '../functions/api/contact.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    if (pathname === '/api/contact') {
      return handleContactRequest({ request, env });
    }

    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Not found.' }),
        {
          status: 404,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found.', { status: 404 });
  },
};
