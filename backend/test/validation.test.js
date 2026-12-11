import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate, safeAssetOrUrl } from '../src/utils/validators.js';
import { hashPassword, verifyPassword } from '../src/utils/password.js';

test('contact validates required fields and rejects unknown keys', () => {
  const body = { name: ' Visitor ', email: 'visitor@example.com', subject: 'Hello', message: 'Portfolio inquiry' };
  assert.equal(validate('contact', body).name, 'Visitor');
  assert.throws(() => validate('contact', { ...body, email: 'invalid' }));
  assert.throws(() => validate('contact', { ...body, read: true }));
  assert.throws(() => validate('contact', { ...body, message: '' }));
});

test('partial project edit preserves other fields and validates slug and order', () => {
  assert.deepEqual(validate('projects', { displayOrder: '3' }, { partial: true }), { displayOrder: '3' });
  assert.throws(() => validate('projects', { slug: '../bad' }, { partial: true }));
  assert.throws(() => validate('projects', { displayOrder: '-1' }, { partial: true }));
  assert.throws(() => validate('projects', { featured: 'true' }, { partial: true }));
  assert.throws(() => validate('projects', { id: 'other' }, { partial: true }));
});

test('asset URL rules reject unsafe schemes, traversal and credentials', () => {
  assert.equal(safeAssetOrUrl('/images/projects/smartstock/01.webp', true), true);
  assert.equal(safeAssetOrUrl('/resume/Shivani-Kumari-Resume.pdf', true), true);
  assert.equal(safeAssetOrUrl('https://github.com/shivanik8797/SmartStock'), true);
  for (const value of ['javascript:alert(1)', '//evil.test/a', '/images/../secret', '/images/%2e%2e/secret', 'https://user:pass@evil.test', 'http://example.com']) {
    assert.equal(safeAssetOrUrl(value, true), false, value);
  }
});

test('scrypt hashes are salted and password verification works', async () => {
  const password = 'test-only-strong-password';
  const first = await hashPassword(password);
  const second = await hashPassword(password);
  assert.notEqual(first, second);
  assert.equal(await verifyPassword(password, first), true);
  assert.equal(await verifyPassword('wrong-password', first), false);
  assert.equal(await verifyPassword(password, 'invalid'), false);
});
