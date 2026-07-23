import * as userService from '../services/user.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';

/**
 * GET /api/users
 */
export const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUser(req.user._id);
  ApiResponse.success(res, { user }, 'User retrieved successfully');
});

/**
 * PATCH /api/users
 */
export const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.user._id, req.body);
  ApiResponse.success(res, { user }, 'User updated successfully');
});
