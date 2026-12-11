import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { HttpError } from './utils/errors.js';
import { errorHandler } from './middleware/error.middleware.js';
import { authRoutes } from './routes/auth.routes.js';
import { portfolioRoutes } from './routes/portfolio.routes.js';
import { contactRoutes } from './routes/contact.routes.js';
import { analyticsRoutes } from './routes/analytics.routes.js';
import { adminRoutes } from './routes/admin.routes.js';

function limit(windowMs, max) {
  return rateLimit({ windowMs, max, standardHeaders: true, legacyHeaders: false,
    message: { message: 'Too many requests. Please try again later.' } });
}

export function createApp(prisma, config) {
  const app = express();
  app.disable('x-powered-by');
  if (config.trustProxy) app.set('trust proxy', config.trustProxy);
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || config.origins.includes(origin)) return callback(null, true);
      callback(new HttpError(403, 'Origin not allowed.'));
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  }));
  app.use(express.json({ limit: '64kb' }));
  app.use('/api', limit(60_000, 180));
  const health = async (req, res) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      res.json({ status: 'ok', database: 'connected' });
    } catch {
      res.status(503).json({ status: 'unavailable', database: 'disconnected' });
    }
  };
  app.get('/', (req, res) => res.json({ service: 'Portfolio API', health: '/api/health' }));
  app.get('/health', health);
  app.get('/api/health', health);
  app.use('/api/auth', authRoutes(prisma, config, limit(15 * 60_000, 10)));
  app.use('/api/portfolio', portfolioRoutes(prisma));
  app.use('/api/contact', contactRoutes(prisma, limit(15 * 60_000, 5)));
  app.use('/api/analytics', analyticsRoutes(prisma, limit(60_000, 60)));
  app.use('/api/admin', adminRoutes(prisma, config));
  app.use((req, res, next) => next(new HttpError(404, 'Endpoint not found.')));
  app.use(errorHandler);
  return app;
}
