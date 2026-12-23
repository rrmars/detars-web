import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// The Worker imports its install scripts as text, which only wrangler resolves.
const source = await readFile(new URL('../workers/get/src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import(`data:text/javascript,${encodeURIComponent(source.replace(/^import (INSTALL_\w+) from "(.*)";$/gm, 'const $1 = "$2";'))}`);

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

const ASSET = 'https://files.example/signed';
const release = () => new Response(null, { status: 302, headers: { location: ASSET } });

// `answers` maps a URL to what each successive request for it gets; the last one repeats.
async function file(t, path, answers) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push([url, new Headers(init.headers).get('range')]);
    const queue = answers[url];
    if (!queue) throw new Error(`unexpected fetch ${url}`);
    return (queue.length > 1 ? queue.shift() : queue[0])();
  });
  const res = await worker.fetch(new Request(`https://get.detars.xyz${path}`, { headers: { range: 'bytes=5-6' } }), {});
  return { res, calls };
}
const bytes = () => new Response('ab', { status: 206, headers: { 'content-range': 'bytes 5-6/9', etag: '"e"', 'set-cookie': 'x=1' } });

test('/file streams only our own installers and keeps resume working', async (t) => {
  const { res, calls } = await file(t, '/file/win/1.3.3', { [WIN]: [release], [ASSET]: [bytes] });
  assert.deepEqual([res.status, res.headers.get('content-range'), res.headers.get('etag'), res.headers.get('set-cookie')], [206, 'bytes 5-6/9', '"e"', null]);
  assert.equal(res.headers.get('content-disposition'), 'attachment; filename="DeTars-1.3.3-x64.exe"');
  assert.equal(res.headers.get('x-upstream-failures'), null);
  assert.deepEqual(calls, [[WIN, null], [ASSET, 'bytes=5-6']]);
  for (const path of ['/file/linux/1.3.3', '/file/win/latest', '/file/win/https://example.com/x']) assert.equal((await file(t, path, {})).res.status, 404);
  assert.equal((await file(t, '/file/win/9.9.9', { [WIN.replaceAll('1.3.3', '9.9.9')]: [() => new Response('', { status: 404 })] })).res.status, 404);
});

test('/file retries when GitHub fails once', async (t) => {
  const refused = () => new Response('', { status: 504 });
  const { res } = await file(t, '/file/win/1.3.3', { [WIN]: [refused, release], [ASSET]: [() => { throw new TypeError('reset'); }, bytes] });
  assert.equal(res.status, 206);
  assert.equal(await res.text(), 'ab');
  assert.equal(res.headers.get('x-upstream-failures'), 'github 504, files error reset');
});

test('/file sends the visitor to a mirror that works when GitHub keeps failing', async (t) => {
  const [first, second] = ['https://ghproxy.monkeyray.net/', 'https://hk.gh-proxy.org/'];
  const page = () => new Response('<html>', { headers: { 'content-type': 'text/html' } });
  const { res, calls } = await file(t, '/file/win/1.3.3', { [WIN]: [() => new Response('', { status: 504 })], [first + WIN]: [page], [second + WIN]: [bytes] });
  assert.deepEqual([res.status, res.headers.get('location')], [302, second + WIN]);
  assert.equal(calls.filter(([url]) => url === WIN).length, 3);
});

test('a slow GitHub answer is given up quickly, a long download is not', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let signal;
  t.mock.method(globalThis, 'fetch', (url, init) => {
    if (url === ASSET) { signal = init.signal; return Promise.resolve(bytes()); }
    if (signal === undefined && !init.signal.aborted) {
      signal = null;
      const hang = new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(new Error('aborted'))));
      queueMicrotask(() => t.mock.timers.tick(3000));
      return hang;
    }
    return Promise.resolve(release());
  });
  const res = await worker.fetch(new Request('https://get.detars.xyz/file/win/1.3.3'), {});
  assert.equal(res.headers.get('x-upstream-failures'), 'github timeout');
  t.mock.timers.tick(3_600_000);
  assert.equal(signal.aborted, false);
});

test('install scripts and manifests are served per platform', async (t) => {
  const get = (path) => worker.fetch(new Request(`https://get.detars.xyz${path}`), {});
  assert.equal(await (await get('/install.sh')).text(), './install.sh');
  assert.equal(await (await get('/install.ps1')).text(), './install.ps1');
  t.mock.method(globalThis, 'fetch', async (url) => Response.json({ from: url }));
  assert.match((await (await get('/manifest-win.json')).json()).from, /windows-backup/);
  assert.doesNotMatch((await (await get('/manifest.json')).json()).from, /windows-backup/);
  const script = await readFile(new URL('../workers/get/src/install.ps1', import.meta.url), 'utf8');
  assert.match(script, /^[\x00-\x7F]*$/, 'Windows PowerShell 5.1 may misread non-ASCII text');
});

test('?via overrides the country, and a pinned Mac version follows the same routes', async (t) => {
  assert.equal((await locate(t, '/win?via=github', { country: 'CN' })).location, WIN);
  assert.equal((await locate(t, '/mac/1.3.3?via=mirror')).location, 'https://get.detars.xyz/file/mac/1.3.3');
});

test('an unreadable manifest falls back to that platform\'s release page', async (t) => {
  assert.equal((await locate(t, '/win', { manifests: false })).location, 'https://github.com/rrmars/detars-releases-windows-backup/releases/latest');
});
