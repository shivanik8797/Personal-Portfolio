import 'dotenv/config';
import { prisma } from '../src/config/database.js';
import { adminCredentials, hashPassword } from '../src/utils/password.js';

try {
  const { email, password } = adminCredentials();
  const admins = await prisma.admin.findMany({ select: { id: true } });
  if (admins.length !== 1) throw new Error('Expected exactly one administrator; seed first.');
  await prisma.admin.update({ where: { id: admins[0].id }, data: {
    email, passwordHash: await hashPassword(password), tokenVersion: { increment: 1 },
  } });
  console.log('Administrator credentials updated. Old sessions are invalid.');
} catch (error) {
  console.error('Reset failed:', error.code || error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
