import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { llmsHeader, editorialPages, editorialUrl, mainSections, scenariosMarker } from './llms-header.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

test('public/llms.txt head is the shared header, followed by the scenario list', () => {
  const text = read('public/llms.txt');
  const at = text.indexOf(scenariosMarker);
  assert.ok(at > 0, 'llms.txt keeps a Scenarios section');
  assert.equal(text.slice(0, at), llmsHeader(root), 'run `node scripts/llms-header.mjs --write` after editorial or section changes');
});

test('llms.txt lists every editorial page and main section once', () => {
  const text = read('public/llms.txt');
  const pages = editorialPages(root);
  assert.ok(pages.length >= 80, `editorial pages: ${pages.length}`);
  for (const page of pages) {
    const url = editorialUrl(page);
    assert.equal(text.split(`](${url})`).length - 1, 1, url);
    assert.ok(page.description.trim().length > 10, `${url}: description`);
  }
  for (const [url] of mainSections) assert.ok(text.includes(`](https://detars.xyz${url})`), url);
});

test('llms usage note and robots.txt carry the same content signal', () => {
  const signal = 'search=yes, ai-input=yes, ai-train=yes';
  const robots = read('src/pages/robots.txt.ts');
  assert.ok(robots.includes(`Content-Signal: ${signal}`));
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(read('public/llms.txt').includes(`Content-Signal ${signal}`));
});
