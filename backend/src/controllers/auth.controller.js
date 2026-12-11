import jwt from 'jsonwebtoken';
import { validate } from '../utils/validators.js';
import { verifyPassword } from '../utils/password.js';
import { HttpError } from '../utils/errors.js';

// Fixed dummy hash is used only to reduce account-existence timing differences.
const dummyHash = `${'0'.repeat(32)}:${'0'.repeat(128)}`;

export function login(prisma, config) {
  return async (req, res) => {
    const { email, password } = validate('login', req.body);
    const admin = await prisma.admin.findUnique({ where: { email: email.toLowerCase() } });
    const valid = await verifyPassword(password, admin?.passwordHash || dummyHash);
    if (!admin || !valid) throw new HttpError(401, 'Invalid email or password.');
    const token = jwt.sign({ ver: admin.tokenVersion }, config.jwtSecret, {
      algorithm: 'HS256', subject: admin.id, issuer: 'shivani-portfolio',
      audience: 'portfolio-admin', expiresIn: '2h',
    });
    res.set('Cache-Control', 'no-store').json({ token, user: { id: admin.id, email: admin.email, role: 'ADMIN' } });
  };
}
