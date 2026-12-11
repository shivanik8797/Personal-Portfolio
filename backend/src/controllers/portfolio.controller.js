import { getPortfolio } from '../services/portfolio.service.js';

export const portfolio = prisma => async (req, res) => {
  res.json(await getPortfolio(prisma));
};
