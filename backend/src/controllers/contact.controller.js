import { validate } from '../utils/validators.js';

export const contact = prisma => async (req, res) => {
  const data = validate('contact', req.body);
  await prisma.message.create({ data });
  res.status(201).json({ message: 'Your message has been received.' });
};
