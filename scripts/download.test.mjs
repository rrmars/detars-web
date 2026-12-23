import assert from 'node:assert/strict';
import test from 'node:test';
import { availability, assets, dl } from '../src/lib/download.ts';

test('published platforms link through the get.detars.xyz entry point', () => {
  assert.equal(availability.macArm, true);
  assert.equal(availability.win, true);
  assert.equal(dl(assets.macArm), 'https://get.detars.xyz/mac');
  assert.equal(dl(assets.win), 'https://get.detars.xyz/win');
});

test('platforms without published installers stay unavailable', () => {
  assert.equal(availability.macIntel, false);
});
