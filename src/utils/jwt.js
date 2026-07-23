import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

/**
 * Generate a signed JWT for the given user payload.
 *
 * @param {{ _id: string, email: string, role: string }} payload
 * @returns {string} Signed JWT
 */
export const generateToken = (payload) => {
  return jwt.sign(
    {
      id: payload._id,
      email: payload.email,
      role: payload.role,
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
};

/**
 * Verify and decode a JWT.
 *
 * @param {string} token
 * @returns {object} Decoded payload
 * @throws {jwt.JsonWebTokenError | jwt.TokenExpiredError}
 */
export const verifyToken = (token) => {
  return jwt.verify(token, config.jwtSecret);
};
