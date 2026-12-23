import { processContactSubmission } from '../../server/contactHandler.js';

const MAX_BODY_BYTES = 32 * 1024;

export async function onRequest(context) {
  const { request, env } = context;

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Payload too large.' }),
      {
        status: 413,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let bodyText = '';
  if (request.method === 'POST') {
    bodyText = await request.text();
    if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Payload too large.' }),
        {
          status: 413,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        }
      );
    }
  }

  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'edge';

  const result = await processContactSubmission({
    method: request.method,
    bodyText,
    clientIp,
    env,
  });

  return new Response(result.body ? JSON.stringify(result.body) : null, {
    status: result.status,
    headers: result.headers,
  });
}
