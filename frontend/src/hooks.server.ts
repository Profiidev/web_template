import type { Handle, HandleFetch } from '@sveltejs/kit/hooks';
import { BACKEND_URL } from '$app/env/private';

const backendUrl = new URL(BACKEND_URL);

export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
  const url = new URL(request.url);
  let rewriteRequest = request;

  if (url.pathname.startsWith('/api/')) {
    url.hostname = backendUrl.hostname;
    url.port = backendUrl.port;
    url.protocol = backendUrl.protocol;

    rewriteRequest = new Request(url.toString(), rewriteRequest);

    const cookie = event.request.headers.get('cookie');
    if (cookie) {
      rewriteRequest.headers.set('cookie', cookie);
    }
  }
  return fetch(rewriteRequest).then((res) => {
    const headers = new Headers(res.headers);
    headers.append('Access-Control-Allow-Origin', '*');
    return new Response(res.body, {
      headers,
      status: res.status,
      statusText: res.statusText
    });
  });
};

// Only what the API client reads. Everything else, e.g. `set-cookie`, would end up readable in the HTML.
const SERIALIZED_HEADERS = new Set(['content-type', 'content-length']);

export const handle: Handle = async ({ event, resolve }) =>
  resolve(event, {
    filterSerializedResponseHeaders: (name) =>
      SERIALIZED_HEADERS.has(name.toLowerCase())
  });
