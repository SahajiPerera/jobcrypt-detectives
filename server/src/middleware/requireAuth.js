import jwt from 'jsonwebtoken';
import { fail } from '../utils/response.js';

// Sets req.user = { id }. Use on every private route.
export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return fail(res, 'Not logged in', 401, 'UNAUTHORIZED');

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id };
    next();
  } catch {
    return fail(res, 'Invalid or expired token', 401, 'UNAUTHORIZED');
  }
};
