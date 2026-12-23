import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// The Worker imports install.sh as text, which only wrangler resolves.
const source = await readFile(new URL('../workers/get/src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import(`data:text/javascript,${encodeURIComponent(source.replace(/^import INSTALL_SH.*$/m, 'const INSTALL_SH = "";'))}`);

const MAC = 'https://github.com/rrmars/detars-releases/releases/download/v1.3.3/DeTars-1.3.3-arm64.dmg';
const WIN = 'https://github.com/rrmars/detars-releases-windows-backup/releases/download/v1.3.3/DeTars-1.3.3-x64.exe';

async function locate(t, path, { country = 'US', manifests = true } = {}) {
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.endsWith('detars-update-stable.json')) {
      if (!manifests) return new Response('', { status: 404 });
      const windows = url.includes('windows-backup');
      return Response.json({ version: '1.3.3', artifacts: [windows
        ? { platform: 'windows', arch: 'x64', downloadUrl: WIN }
        : { platform: 'macos', arch: 'arm64', downloadUrl: MAC }] });
    }
    throw new Error(`unexpected fetch ${url}`);
  });
  const request = new Request(`https://get.detars.xyz${path}`);
  Object.defineProperty(request, 'cf', { value: { country } });
  const response = await worker.fetch(request, {});
  return { status: response.status, location: response.headers.get('location') };
}

test('each platform redirects to the installer of its own release repo', async (t) => {
  assert.deepEqual(await locate(t, '/mac'), { status: 302, location: MAC });
  assert.deepEqual(await locate(t, '/win'), { status: 302, location: WIN });
  assert.equal((await locate(t, '/toString')).status, 404);
});

test('mainland visitors get the installer from this host', async (t) => {
  assert.equal((await locate(t, '/win', { country: 'CN' })).location, 'https://get.detars.xyz/file/win/1.3.3');
  assert.equal((await locate(t, '/mac', { country: 'CN' })).location, 'https://get.detars.xyz/file/mac/1.3.3');
});

test('/file streams only our own installers and keeps resume working', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push([url, init.headers.get('range')]);
    return new Response('ab', { status: 206, headers: { 'content-range': 'bytes 5-6/9', etag: '"e"', 'set-cookie': 'x=1' } });
  });
  const get = (path) => worker.fetch(new Request(`https://get.detars.xyz${path}`, { headers: { range: 'bytes=5-6' } }), {});
  const res = await get('/file/win/1.3.3');
  assert.deepEqual([res.status, res.headers.get('content-range'), res.headers.get('etag'), res.headers.get('set-cookie')], [206, 'bytes 5-6/9', '"e"', null]);
  assert.equal(res.headers.get('content-disposition'), 'attachment; filename="DeTars-1.3.3-x64.exe"');
  assert.deepEqual(calls, [[WIN, 'bytes=5-6']]);
  for (const path of ['/file/linux/1.3.3', '/file/win/latest', '/file/win/https://example.com/x']) assert.equal((await get(path)).status, 404);
  assert.equal(calls.length, 1);
});

test('?via overrides the country, and a pinned Mac version follows the same routes', async (t) => {
  assert.equal((await locate(t, '/win?via=github', { country: 'CN' })).location, WIN);
  assert.equal((await locate(t, '/mac/1.3.3?via=mirror')).location, 'https://get.detars.xyz/file/mac/1.3.3');
});

test('an unreadable manifest falls back to that platform\'s release page', async (t) => {
  assert.equal((await locate(t, '/win', { manifests: false })).location, 'https://github.com/rrmars/detars-releases-windows-backup/releases/latest');
});
