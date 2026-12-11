import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';

export function authRoutes(prisma, config, limiter) {
  const router = Router();
  router.post('/login', limiter, login(prisma, config));
  return router;
}
