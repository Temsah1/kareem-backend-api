import * as authService from '../services/auth.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';

/**
 * POST /api/auth/signup
 */
export const signup = asyncHandler(async (req, res) => {
  const { user, token } = await authService.signup(req.body);

  ApiResponse.created(res, { user, token }, 'User registered successfully');
});

/**
 * POST /api/auth/login
 */
export const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);

  ApiResponse.success(res, { user, token }, 'Login successful');
});

/**
 * POST /api/auth/logout
 * Client-side token invalidation (stateless JWT).
 */
export const logout = asyncHandler(async (_req, res) => {
  // With stateless JWT the server doesn't need to do anything.
  // The client should discard the token.
  ApiResponse.success(res, null, 'Logged out successfully');
});
