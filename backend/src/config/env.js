import 'dotenv/config';

export function loadConfig() {
  const port = Number(process.env.PORT || 5000);
  const jwtSecret = process.env.JWT_SECRET || '';
  const databaseUrl = process.env.DATABASE_URL || '';
  const trustProxy = Number(process.env.TRUST_PROXY || 0);
  const production = process.env.NODE_ENV === 'production';
  const origins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173')
    .split(',').map(value => value.trim()).filter(Boolean);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid PORT.');
  }
  if (!Number.isInteger(trustProxy) || trustProxy < 0 || trustProxy > 3) {
    throw new Error('Invalid TRUST_PROXY.');
  }
  if (!/^postgres(ql)?:\/\//.test(databaseUrl) || databaseUrl.includes('USER:PASSWORD')) {
    throw new Error('Set DATABASE_URL in backend/.env.');
  }
  if (jwtSecret.length < 48 || jwtSecret.startsWith('REPLACE_')) {
    throw new Error('Set a random JWT_SECRET of at least 48 characters.');
  }
  for (const origin of origins) {
    let url;
    try { url = new URL(origin); } catch { throw new Error('Invalid FRONTEND_ORIGINS.'); }
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)
        || (production && url.protocol !== 'https:')) {
      throw new Error('Invalid FRONTEND_ORIGINS. Use exact origins without trailing slashes.');
    }
  }
  return { port, jwtSecret, trustProxy, origins, production };
}
