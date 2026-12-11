import { Router } from 'express';
import { portfolio } from '../controllers/portfolio.controller.js';

export function portfolioRoutes(prisma) {
  const router = Router();
  router.get('/', portfolio(prisma));
  return router;
}
