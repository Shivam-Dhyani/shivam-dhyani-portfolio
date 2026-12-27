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
