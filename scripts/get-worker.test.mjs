import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// The Worker imports install.sh as text, which only wrangler resolves.
const source = await readFile(new URL('../workers/get/src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import(`data:text/javascript,${encodeURIComponent(source.replace(/^import INSTALL_SH.*$/m, 'const INSTALL_SH = "";'))}`);

const MAC = 'https://github.com/rrmars/detars-releases/releases/download/v1.3.3/DeTars-1.3.3-arm64.dmg';
const WIN = 'https://github.com/rrmars/detars-releases-windows-backup/releases/download/v1.3.3/DeTars-1.3.3-x64.exe';

async function locate(t, path, { country = 'US', mirror = () => new Response('x', { status: 206 }), manifests = true } = {}) {
  const probed = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.endsWith('detars-update-stable.json')) {
      if (!manifests) return new Response('', { status: 404 });
      const windows = url.includes('windows-backup');
      return Response.json({ version: '1.3.3', artifacts: [windows
        ? { platform: 'windows', arch: 'x64', downloadUrl: WIN }
        : { platform: 'macos', arch: 'arm64', downloadUrl: MAC }] });
    }
    probed.push(url);
    return mirror(url);
  });
  const request = new Request(`https://get.detars.xyz${path}`);
  Object.defineProperty(request, 'cf', { value: { country } });
  const response = await worker.fetch(request, {});
  return { status: response.status, location: response.headers.get('location'), probed };
}

test('each platform redirects to the installer of its own release repo', async (t) => {
  assert.deepEqual(await locate(t, '/mac'), { status: 302, location: MAC, probed: [] });
  assert.deepEqual(await locate(t, '/win'), { status: 302, location: WIN, probed: [] });
  assert.equal((await locate(t, '/toString')).status, 404);
});

test('mainland visitors skip mirrors that are gone or answer with a web page', async (t) => {
  const { location, probed } = await locate(t, '/win', { country: 'CN', mirror: (url) => {
    if (url.startsWith('https://ghproxy.monkeyray.net/')) throw new TypeError('no such host');
    if (url.startsWith('https://hk.gh-proxy.org/')) return new Response('<html>', { headers: { 'content-type': 'text/html' } });
    return new Response('x', { status: 206 });
  } });
  assert.equal(location, `https://hk.gh-proxy.com/${WIN}`);
  assert.equal(probed.length, 3);
});

test('?via overrides the country, and a pinned Mac version follows the same routes', async (t) => {
  assert.equal((await locate(t, '/win?via=github', { country: 'CN' })).location, WIN);
  assert.equal((await locate(t, '/mac/1.3.3?via=mirror')).location, `https://ghproxy.monkeyray.net/${MAC}`);
});

test('an unreadable manifest falls back to that platform\'s release page', async (t) => {
  assert.equal((await locate(t, '/win', { manifests: false })).location, 'https://github.com/rrmars/detars-releases-windows-backup/releases/latest');
});
