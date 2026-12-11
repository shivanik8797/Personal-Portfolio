import { Router } from 'express';
import { requireAdmin } from '../middleware/auth.middleware.js';
import * as admin from '../controllers/admin.controller.js';

export function adminRoutes(prisma, config) {
  const router = Router();
  router.use(requireAdmin(prisma, config));
  router.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  router.get('/dashboard', admin.dashboard(prisma));
  router.get('/profile', admin.profile(prisma));
  router.patch('/profile', admin.updateProfile(prisma));
  router.get('/messages', admin.messages(prisma));
  router.patch('/messages/:id', admin.updateMessage(prisma));
  router.delete('/messages/:id', admin.removeMessage(prisma));
  router.get('/:resource', admin.list(prisma));
  router.post('/:resource', admin.create(prisma));
  router.patch('/:resource/:id', admin.update(prisma));
  router.delete('/:resource/:id', admin.remove(prisma));
  return router;
}
