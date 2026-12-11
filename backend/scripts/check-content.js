import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validate } from '../src/utils/validators.js';

const data = JSON.parse(await readFile(new URL('../prisma/content.json', import.meta.url), 'utf8'));
validate('profile', data.profile);
for (const [resource, rows] of Object.entries(data)) {
  if (resource === 'profile') continue;
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length, `Duplicate ${resource} IDs`);
  for (const { id, ...fields } of rows) validate(resource, fields, { preserveUndatedExperience: true });
}
assert.deepEqual(data.projects.map(p => p.slug), ['smartstock','bill-buddy','artisan-ai','crisis-connect','agrinexus','glitchlens-ai']);
assert.deepEqual(data.projects.map(p => p.displayOrder), ['1','2','3','4','5','6']);
assert.equal(data.projects.reduce((count,p) => count + p.screenshots.length, 0), 31);
assert.equal(data.certificates.length, 20);
console.log('Content checks passed: six projects, 31 screenshots, 20 certificates, correct project order.');
