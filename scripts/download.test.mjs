import assert from 'node:assert/strict';
import test from 'node:test';
import { availability, assets, backupDl, dl } from '../src/lib/download.ts';

test('published platforms link through the get.detars.xyz entry point', () => {
  assert.equal(availability.macArm, true);
  assert.equal(availability.win, true);
  assert.equal(dl(assets.macArm), 'https://get.detars.xyz/mac');
  assert.equal(dl(assets.win), 'https://get.detars.xyz/win');
});

test('platforms without published installers stay unavailable', () => {
  assert.equal(availability.macIntel, false);
});

test('the backup link avoids get.detars.xyz and names the published version', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => (url.includes('windows-backup') ? Response.json({ version: '2.0.1' }) : new Response('', { status: 502 })));
  t.mock.method(console, 'warn', () => {});
  assert.equal(await backupDl(dl(assets.win)), 'https://ghproxy.monkeyray.net/https://github.com/rrmars/detars-releases-windows-backup/releases/download/v2.0.1/DeTars-2.0.1-x64.exe');
  assert.match(await backupDl(dl(assets.macArm)), /^https:\/\/ghproxy\.monkeyray\.net\/.*\/v(\d+\.\d+\.\d+)\/DeTars-\1-arm64\.dmg$/);
  assert.equal(await backupDl('https://example.com/win'), undefined);
});
