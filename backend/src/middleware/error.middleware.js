import { HttpError } from '../utils/errors.js';

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof HttpError) return res.status(error.status).json({ message: error.message });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' });
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request too large.' });
  if (error.code === 'P2002') return res.status(409).json({ message: 'A record with that unique value already exists.' });
  if (error.code === 'P2025') return res.status(404).json({ message: 'Record not found.' });
  // Log only the error category, never request bodies or connection strings.
  console.error('API error:', error.code || error.name || 'UnknownError');
  return res.status(500).json({ message: 'Server error. Please try again.' });
}
