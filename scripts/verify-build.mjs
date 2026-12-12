import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parse } from 'parse5';

const root = resolve(process.env.PORTFOLIO_DIST || 'dist');
const base = (process.env.PORTFOLIO_BASE || '/').replace(/\/$/, '');
const origin = 'https://portfolio.test';
const files = await readdir(root, { recursive: true, withFileTypes: true });
const paths = new Set(files.filter((entry) => entry.isFile())
  .map((entry) => resolve(entry.parentPath, entry.name).slice(root.length + 1).replaceAll('\\', '/')));
const htmlFiles = [...paths].filter((file) => file.endsWith('.html'));
const documents = new Map();
const externalLinks = new Set();
const expectedPages = ['index.html', 'about/index.html', 'contact/index.html', 'projects/index.html', 'resume/index.html', '404.html'];
const privatePatterns = /(?:\b[a-z]:[\\/](?:users|portfolio|mysport)|file:\/\/|review-local\/|gh[oprsu]_[A-Za-z0-9]{24,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:https?:\/\/)(?:localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)|\b\d{8}\b|\b1[3-9]\d{9}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,})/i;

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes || []) yield* elements(child);
}

for (const file of expectedPages) assert(paths.has(file), `Missing page: ${file}`);
assert(htmlFiles.some((file) => /^projects\/[^/]+\/index\.html$/.test(file)), 'Missing project detail pages');
assert([...paths].every((file) => /^(?:(?:_astro|media)\/|favicon\.svg$|.*\.html$)/.test(file)), 'Unexpected file in the public output');

for (const file of htmlFiles) {
  const source = await readFile(resolve(root, file), 'utf8');
  assert(!privatePatterns.test(source), `Possible private data in ${file}`);
  const nodes = [...elements(parse(source))].map(({ tagName, attrs }) => [tagName, Object.fromEntries(attrs.map(({ name, value }) => [name, value]))]);
  const ids = nodes.filter(([, attrs]) => attrs.id).map(([, attrs]) => attrs.id);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${file}`);
  assert.equal(nodes.filter(([tag]) => tag === 'h1').length, 1, `Expected one H1 in ${file}`);
  assert(nodes.some(([tag, attrs]) => tag === 'html' && attrs.lang === 'en'), `Missing English lang in ${file}`);
  assert(nodes.every(([tag, attrs]) => tag !== 'img' || 'alt' in attrs), `Missing image alt in ${file}`);
  assert(!nodes.some(([tag, attrs]) => tag === 'meta' && attrs.name === 'robots' && /noindex|nofollow|noimageindex|none/i.test(attrs.content)), `Indexing restricted in ${file}`);
  assert(nodes.some(([tag, attrs]) => tag === 'meta' && attrs.name === 'referrer' && attrs.content === 'no-referrer'), `Missing referrer policy in ${file}`);
  documents.set(file, { nodes, ids });
}

function verifyUrl(raw, file, isAsset) {
  if (isAsset && /^data:font\/woff2?;base64,/i.test(raw)) return;
  const url = new URL(raw, `${origin}${base}/${file.replace(/index\.html$/, '')}`);
  if (url.origin !== origin) {
    assert(!isAsset && url.protocol === 'https:', `Unexpected external resource in ${file}`);
    externalLinks.add(url.href);
    return;
  }
  assert(url.pathname.startsWith(`${base}/`), `Link drops the base path: ${raw} in ${file}`);
  const relative = decodeURIComponent(url.pathname.slice(base.length + 1));
  const target = relative.endsWith('/') || !relative ? `${relative}index.html` : relative;
  assert(paths.has(target), `Broken build link: ${raw} in ${file}`);
  if (url.hash && target.endsWith('.html')) {
    assert(documents.get(target)?.ids.includes(decodeURIComponent(url.hash.slice(1))), `Missing fragment: ${raw} in ${file}`);
  }
}

for (const [file, { nodes }] of documents) {
  for (const [tag, attrs] of nodes) {
    if ((tag === 'a' || tag === 'link') && attrs.href && attrs.rel !== 'canonical') verifyUrl(attrs.href, file, tag === 'link');
    if (attrs.src) verifyUrl(attrs.src, file, true);
  }
}

for (const file of paths) {
  if (!file.endsWith('.css')) continue;
  const css = await readFile(resolve(root, file), 'utf8');
  for (const [, raw] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) verifyUrl(raw, file, true);
}

if (process.argv.includes('--external')) {
  await Promise.all([...externalLinks].map(async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    await response.body?.cancel();
    assert(response.ok, `External link returned ${response.status}: ${url}`);
    console.log(`${response.status} ${url}`);
  }));
}

console.log(`Verified ${htmlFiles.length} HTML pages, ${paths.size} files, internal links, fragments, and local asset references under ${base || '/'}.`);
