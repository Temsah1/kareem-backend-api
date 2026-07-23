import { User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';

/**
 * Get the authenticated user's profile.
 *
 * @param {string} userId
 * @returns {object} User document
 */
export const getUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return user;
};

/**
 * Update the authenticated user's profile.
 * Only allows updating name, email, and password.
 *
 * @param {string} userId
 * @param {object} updates
 * @returns {object} Updated user document
 */
export const updateUser = async (userId, updates) => {
  const allowedFields = ['name', 'email', 'password'];
  const filteredUpdates = {};

  for (const key of allowedFields) {
    if (updates[key] !== undefined) {
      filteredUpdates[key] = updates[key];
    }
  }

  if (Object.keys(filteredUpdates).length === 0) {
    throw ApiError.badRequest('No valid fields to update');
  }

  // Check duplicate email if email is being updated
  if (filteredUpdates.email) {
    const existingUser = await User.findOne({
      email: filteredUpdates.email,
      _id: { $ne: userId },
    });
    if (existingUser) {
      throw ApiError.conflict('Email is already in use');
    }
  }

  // Use findById + save to trigger pre-save hooks (password hashing)
  const user = await User.findById(userId).select('+password');
  if (!user) {
    throw ApiError.notFound('User not found');
  }

  Object.assign(user, filteredUpdates);
  await user.save();

  return user;
};
