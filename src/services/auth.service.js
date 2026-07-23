import { User } from '../models/index.js';
import { generateToken } from '../utils/jwt.js';
import ApiError from '../utils/ApiError.js';

/**
 * Register a new user.
 *
 * @param {{ name: string, email: string, password: string }} data
 * @returns {{ user: object, token: string }}
 */
export const signup = async (data) => {
  const { name, email, password } = data;

  // Check for duplicate email
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw ApiError.conflict('Email is already registered');
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user);

  return { user, token };
};

/**
 * Authenticate an existing user.
 *
 * @param {{ email: string, password: string }} data
 * @returns {{ user: object, token: string }}
 */
export const login = async (data) => {
  const { email, password } = data;

  // findOne with +password to explicitly include the password field
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = generateToken(user);

  // Remove password from the returned object
  const userObj = user.toJSON();

  return { user: userObj, token };
};
