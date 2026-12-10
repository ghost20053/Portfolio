import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { sitePages, navigationItems } from './site-shared.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = sitePages();
const idsByPage = new Map();
const placeholderPages = [];
const voidElements = new Set(['meta', 'link', 'br', 'img', 'input', 'hr', 'source']);

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  if (/class="[^"]*(?:media-placeholder|draft-notice)/.test(html)) {
    placeholderPages.push(page);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${page}: duplicate IDs`);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${page}: expected one h1`);
  idsByPage.set(page, new Set(ids));
  const stack = [];
  for (const [, closing, tag] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi)) {
    if (voidElements.has(tag)) continue;
    if (closing) assert.equal(stack.pop(), tag, `${page}: mismatched ${tag}`);
    else stack.push(tag);
  }
  assert.equal(stack.length, 0, `${page}: unclosed tags`);
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt="[^"]*"/.test(image), `${page}: image needs alt text`);
    assert(/\bwidth="\d+"/.test(image) && /\bheight="\d+"/.test(image),
      `${page}: image needs explicit dimensions`);
  }
}

let checkedLinks = 0;
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(raw)) continue;
    const url = new URL(raw, `https://portfolio.test/${page}`);
    let local = decodeURIComponent(url.pathname.slice(1));
    if (local.endsWith('/')) local += 'index.html';
    assert(fs.existsSync(path.join(root, local)), `${page}: missing ${local}`);
    if (/\.(css|js)$/.test(local)) {
      const expectedVersion = createHash('sha256')
        .update(fs.readFileSync(path.join(root, local))).digest('hex').slice(0, 10);
      assert.equal(url.searchParams.get('v'), expectedVersion,
        `${page}: stale ${local}; run node scripts/build-projects.mjs`);
    }
    if (url.hash && idsByPage.has(local)) {
      assert(idsByPage.get(local).has(decodeURIComponent(url.hash.slice(1))),
        `${page}: missing anchor ${raw}`);
    }
    checkedLinks++;
  }
}

const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  const navigation = html.match(/<div class="links" id="navigation-links">([\s\S]*?)<\/div>/)[1];
  const labels = [...navigation.matchAll(/<a\b[^>]*>([^<]+)<\/a>/g)].map(match => match[1]);
  assert.deepEqual(labels, navigationItems.map(item => item[1]), `${page}: consistent navigation`);
  assert.equal((navigation.match(/aria-current="page"/g) || []).length, 1, `${page}: active page`);
}
const catalogue = fs.readFileSync(path.join(root, 'projects/index.html'), 'utf8');
assert(catalogue.includes('Project Butterfly'), 'Keep the approved experiment entry');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'data/projects.json'), 'utf8'));
for (const project of projects) {
  assert.equal(catalogue.includes(`${project.slug}.html`), project.listed !== false,
    `${project.slug}: catalogue visibility must match listed status`);
}
assert(!home.includes('Dark Matter'), 'Dark Matter remains excluded');
assert(home.includes('Game Designer &amp; Developer'), 'Missing professional identity');
assert(home.includes('First Class Honours'), 'Preserve confirmed Honours outcome');
assert(!home.includes('Awaiting assessment'), 'Remove superseded Honours status');
console.log(`Passed: ${pages.length} pages, ${checkedLinks} local links/assets, HTML structure, image attributes and content checks.`);
if (placeholderPages.length) {
  console.log(`Development placeholders remain in: ${placeholderPages.join(', ')}`);
  if (process.argv.includes('--release')) {
    console.error('Not ready to publish: replace or remove development placeholders first.');
    process.exitCode = 1;
  }
}
