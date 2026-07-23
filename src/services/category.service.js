import { Category } from '../models/index.js';
import ApiError from '../utils/ApiError.js';

/**
 * Create a new category.
 *
 * @param {{ name: string, description?: string }} data
 * @returns {object} Created category
 */
export const createCategory = async (data) => {
  const existing = await Category.findOne({ name: data.name });
  if (existing) {
    throw ApiError.conflict('Category with this name already exists');
  }

  const category = await Category.create(data);
  return category;
};

/**
 * Get all categories.
 *
 * @returns {object[]} Array of categories
 */
export const listCategories = async () => {
  const categories = await Category.find().sort('name').lean();
  return categories;
};

/**
 * Get a single category by ID.
 *
 * @param {string} categoryId
 * @returns {object} Category document
 */
export const getCategory = async (categoryId) => {
  const category = await Category.findById(categoryId);
  if (!category) {
    throw ApiError.notFound('Category not found');
  }
  return category;
};

/**
 * Update a category by ID.
 *
 * @param {string} categoryId
 * @param {object} updates
 * @returns {object} Updated category
 */
export const updateCategory = async (categoryId, updates) => {
  // Check for duplicate name if name is being updated
  if (updates.name) {
    const existing = await Category.findOne({
      name: updates.name,
      _id: { $ne: categoryId },
    });
    if (existing) {
      throw ApiError.conflict('Category with this name already exists');
    }
  }

  const category = await Category.findByIdAndUpdate(categoryId, updates, {
    new: true,
    runValidators: true,
  });

  if (!category) {
    throw ApiError.notFound('Category not found');
  }

  return category;
};

/**
 * Delete a category by ID.
 *
 * @param {string} categoryId
 */
export const deleteCategory = async (categoryId) => {
  const category = await Category.findByIdAndDelete(categoryId);
  if (!category) {
    throw ApiError.notFound('Category not found');
  }
};
