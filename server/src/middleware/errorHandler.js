import { fail } from '../utils/response.js';

export const notFound = (req, res) =>
  fail(res, `Route not found: ${req.method} ${req.originalUrl}`, 404, 'NOT_FOUND');

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  console.error(err);
  fail(res, err.message || 'Server error', err.status || 500, err.code || 'SERVER_ERROR');
};
