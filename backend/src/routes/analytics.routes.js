import { Router } from 'express';
import { analytics } from '../controllers/analytics.controller.js';

export function analyticsRoutes(prisma, limiter) {
  const router = Router();
  router.post('/events', limiter, analytics(prisma));
  return router;
}
