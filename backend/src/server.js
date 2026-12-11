import { loadConfig } from './config/env.js';
import { prisma } from './config/database.js';
import { createApp } from './app.js';

let server;
try {
  const config = loadConfig();
  await prisma.$connect();
  server = createApp(prisma, config).listen(config.port, '0.0.0.0', () => {
    console.log(`Portfolio API is running on port ${config.port}`);
  });
  server.on('error', async error => {
    console.error('Server startup failed:', error.code || error.name);
    await prisma.$disconnect();
    process.exit(1);
  });
} catch (error) {
  console.error('Startup failed:', error.code || (error.name === 'Error' ? error.message : error.name));
  await prisma.$disconnect();
  process.exit(1);
}

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
