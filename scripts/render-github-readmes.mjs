import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const [address, build = 'dist', output = 'review-local/github-with-links'] = process.argv.slice(2);
assert(address, 'Provide the approved HTTPS portfolio URL, including any Pages subpath.');
const site = new URL(address);
assert(site.protocol === 'https:' && !site.search && !site.hash && !site.username && !site.password,
  'Use an HTTPS site URL without a query, fragment, or credentials.');
site.pathname = site.pathname.replace(/\/*$/, '/');

const routes = {
  BlackDuomu: '',
  AquaSim: 'projects/aquasim/',
  'War-and-Peace': 'projects/war-and-peace/',
  MySport: 'projects/mysport/',
  'Posture-Recognition': 'projects/mysport/',
  BJUTDog: 'projects/bjutdog/',
  BJUTDog_backend: 'projects/bjutdog/',
  'TongueLens-Android': 'projects/tonguelens/',
  'TongueLens-Service': 'projects/tonguelens/',
  bjutlink: 'projects/bjutlink/',
};

const drafts = resolve('review-local/github');
const destination = resolve(output);
const directories = (await readdir(drafts, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && existsSync(join(drafts, entry.name, 'README.md')))
  .map((entry) => entry.name).sort();
assert.deepEqual(directories, Object.keys(routes).sort(), 'Update the route mapping when the reviewed README set changes.');

const rendered = await Promise.all(directories.map(async (repository) => {
  const route = routes[repository];
  const [draft, page] = await Promise.all([
    readFile(join(drafts, repository, 'README.md'), 'utf8'),
    readFile(join(build, route, 'index.html'), 'utf8'),
  ]);
  const gitHubPath = repository === 'BlackDuomu' ? 'BlackDuomu' : 'BlackDuomu/' + repository;
  assert(page.includes(`href="https://github.com/${gitHubPath}"`), `Expected GitHub link in the built page for ${repository}`);
  assert(!/^## Portfolio\s*$/m.test(draft), `Remove the previous generated link from the draft for ${repository}`);
  const label = route ? 'Project case study' : 'Personal portfolio';
  const link = new URL(route, site);
  return { repository, content: `${draft.trimEnd()}\n\n## Portfolio\n\n[${label}](${link.href})\n` };
}));

await mkdir(destination);
for (const { repository, content } of rendered) {
  const directory = join(destination, repository);
  await mkdir(directory);
  await writeFile(join(directory, 'README.md'), content, { flag: 'wx' });
}
console.log(`Generated ${rendered.length} local README files with verified case-study routes in ${destination}.`);
