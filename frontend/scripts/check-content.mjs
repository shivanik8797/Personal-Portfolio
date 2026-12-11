import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const content = JSON.parse(readFileSync(new URL('src/data/personal-content.json', root), 'utf8'));
const expected = ['smartstock', 'bill-buddy', 'artisan-ai', 'crisis-connect', 'agrinexus', 'glitchlens-ai'];
const projects = [...content.projects].sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder));
assert.deepEqual(projects.map(p => p.slug), expected);
assert.equal(content.certificates.length, 20);
assert.equal(new Set(content.certificates.map(c => c.imageUrl)).size, 20);
assert.equal(projects.flatMap(p => p.screenshots || []).length, 31);
assert.equal(projects.filter(p => p.liveUrl).length, 3);
assert.equal(projects.filter(p => p.githubUrl).length, 5);

function checkPaths(value) {
  if (Array.isArray(value)) return value.forEach(checkPaths);
  if (value && typeof value === 'object') return Object.values(value).forEach(checkPaths);
  if (typeof value === 'string' && /^\/(images|resume)\//.test(value)) {
    assert(existsSync(resolve(new URL('public', root).pathname, `.${value}`)), `Missing asset: ${value}`);
  }
}
checkPaths(content);
console.log('PASS: six ordered projects, twenty certificates, thirty-one screenshots, five repositories, three live links, and local asset paths.');
