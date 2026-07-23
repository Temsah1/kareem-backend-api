import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from './asyncHandler.js';

/**
 * Authenticate the request by verifying the JWT in the Authorization header.
 * Attaches the full user document (minus password) to req.user.
 */
export const authenticate = asyncHandler(async (req, _res, next) => {
  // 1. Extract token
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Access denied. No token provided.');
  }

  const token = authHeader.split(' ')[1];

  // 2. Verify token
  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw ApiError.unauthorized('Token has expired. Please login again.');
    }
    throw ApiError.unauthorized('Invalid token.');
  }

  // 3. Check user still exists
  const user = await User.findById(decoded.id);
  if (!user) {
    throw ApiError.unauthorized('User belonging to this token no longer exists.');
  }

  req.user = user;
  next();
});

/**
 * Authorize access based on user roles.
 *
 * @param  {...string} roles - Allowed roles (e.g. 'admin', 'user')
 * @returns {Function} Express middleware
 */
export const authorize = (...roles) => {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      throw ApiError.forbidden('You do not have permission to perform this action.');
    }
    next();
  };
};
