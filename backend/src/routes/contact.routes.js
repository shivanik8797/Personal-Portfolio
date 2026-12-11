import { Router } from 'express';
import { contact } from '../controllers/contact.controller.js';

export function contactRoutes(prisma, limiter) {
  const router = Router();
  router.post('/', limiter, contact(prisma));
  return router;
}
