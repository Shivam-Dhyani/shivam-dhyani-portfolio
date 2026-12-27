import { profile } from '../../worker/mentoring.mjs';

export const config = { path: '/api/mentoring' };

export default async function mentoring(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const response = await profile();
  if (request.method === 'HEAD') return new Response(null, { headers: response.headers });
  return response;
}
