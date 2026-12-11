import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { prisma } from '../src/config/database.js';
import { adminCredentials, hashPassword } from '../src/utils/password.js';
import { resources } from '../src/services/portfolio.service.js';
import { validate } from '../src/utils/validators.js';

try {
  const content = JSON.parse(await readFile(new URL('./content.json', import.meta.url), 'utf8'));
  const { email, password } = adminCredentials();
  const passwordHash = await hashPassword(password);
  const profile = validate('profile', content.profile);
  const records = Object.fromEntries(Object.keys(resources).map(key => [key,
    content[key].map(({ id, ...fields }, sortOrder) => ({ id, ...validate(key, fields, { preserveUndatedExperience: true }), sortOrder })),
  ]));
  await prisma.$transaction(async tx => {
    // A second seed must never overwrite or restore content edited in the admin UI.
    const existing = await tx.profile.findUnique({ where: { id: 'main' } });
    if (!existing) {
      await tx.profile.create({ data: { id: 'main', ...profile } });
      for (const [resource, model] of Object.entries(resources)) {
        await tx[model].createMany({ data: records[resource] });
      }
    }
    // Single administrator. Existing credentials are never replaced by normal seeding.
    if (await tx.admin.count() === 0) await tx.admin.create({ data: { email, passwordHash } });
  }, { maxWait: 10000, timeout: 60000 });
  console.log('Seed complete. Existing portfolio content and administrator credentials were preserved.');
} catch (error) {
  console.error('Seed failed:', error.code || error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
