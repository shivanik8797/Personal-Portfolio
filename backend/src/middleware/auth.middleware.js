import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/errors.js';

export function requireAdmin(prisma, config) {
  return async (req, res, next) => {
    const header = req.get('Authorization') || '';
    const match = /^Bearer ([^\s]+)$/.exec(header);
    if (!match) throw new HttpError(401, 'Administrator sign-in required.');
    let payload;
    try {
      payload = jwt.verify(match[1], config.jwtSecret, {
        algorithms: ['HS256'], issuer: 'shivani-portfolio', audience: 'portfolio-admin',
      });
    } catch {
      throw new HttpError(401, 'Invalid or expired session.');
    }
    if (!payload || typeof payload.sub !== 'string' || !Number.isInteger(payload.ver)) {
      throw new HttpError(401, 'Invalid session.');
    }
    const admin = await prisma.admin.findUnique({ where: { id: payload.sub } });
    if (!admin || admin.tokenVersion !== payload.ver) throw new HttpError(401, 'Session expired.');
    req.admin = { id: admin.id, email: admin.email };
    next();
  };
}
