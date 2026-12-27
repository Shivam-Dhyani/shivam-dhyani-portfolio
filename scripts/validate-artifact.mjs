import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';

const request = (path, method = 'GET') =>
  worker.fetch(new Request('https://example.org' + path, {method}));

const home = await request('/');
assert.equal(home.status, 200);
const html = await home.text();
const resumeLinks = [...html.matchAll(/<a[^>]*class="pill resume"[^>]*href="([^"]+)"/g)];
assert.equal(resumeLinks.length, 2);
const drive = resumeLinks[0][1];
assert.match(drive, /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view(?:\?|$)/);
assert.equal(resumeLinks[1][1], drive);
for (const method of ['GET','HEAD']) {
  const response = await request('/Shivam_Dhyani_Resume.pdf', method);
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), drive);
}
for (const [, path] of html.matchAll(/(?:src|href)="([^":#]+)"/g)) {
  const asset = await request('/' + path);
  assert.equal(asset.status, 200, path);
  assert.ok((await asset.arrayBuffer()).byteLength > 0, path);
}
assert.equal((await request('/missing')).status, 404);
console.log('Resume links, redirects and local assets passed.');

const {default: mentoring, config} = await import('../netlify/functions/mentoring.mjs');
assert.equal(config.path, '/api/mentoring');
const endpoint = 'https://example.org' + config.path;
const originalFetch = globalThis.fetch;
try {
  globalThis.fetch = async () => new Response('<aside>4.9/5 120 ratings 640 bookings 70 testimonials</aside><figure>Pinned<blockquote>Great session!</blockquote></figure>');
  const stats = await (await mentoring(new Request(endpoint))).json();
  assert.equal(stats.stars, '4.9');
  assert.equal(stats.bookings, '640');
  assert.equal(stats.pinned[0].text, 'Great session!');
  assert.equal((await mentoring(new Request(endpoint, {method:'HEAD'}))).body, null);
  assert.equal((await mentoring(new Request(endpoint, {method:'POST'}))).status, 405);
  globalThis.fetch = async () => { throw new Error('Simulated outage'); };
  assert.equal((await (await request(config.path)).json()).checked, null);
} finally {
  globalThis.fetch = originalFetch;
}
const {readFileSync} = await import('node:fs');
const settings = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
assert.ok(settings.includes('to = "' + drive + '"'));
console.log('Netlify function, offline fallback and resume target passed.');
