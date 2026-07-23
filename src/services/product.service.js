import { Product, Category } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { buildPagination } from '../utils/pagination.js';

/**
 * Create a new product.
 *
 * @param {object} data - Product data
 * @param {string} userId - Creator's user ID
 * @returns {object} Created product
 */
export const createProduct = async (data, userId) => {
  // Verify category exists
  const category = await Category.findById(data.category);
  if (!category) {
    throw ApiError.notFound('Category not found');
  }

  const product = await Product.create({ ...data, createdBy: userId });
  return product.populate([
    { path: 'category', select: 'name' },
    { path: 'createdBy', select: 'name email' },
  ]);
};

/**
 * List products with pagination, search, sorting, and category filter.
 *
 * @param {object} query - req.query
 * @returns {{ products: object[], pagination: object }}
 */
export const listProducts = async (query) => {
  const filter = {};

  // --- Category filter ---
  if (query.category) {
    filter.category = query.category;
  }

  // --- Text search ---
  if (query.search) {
    filter.$text = { $search: query.search };
  }

  // --- Sorting ---
  let sort = '-createdAt'; // default: newest first
  if (query.sort) {
    sort = query.sort;
  }

  // --- Pagination ---
  const totalResults = await Product.countDocuments(filter);
  const pagination = buildPagination(query, totalResults);

  const products = await Product.find(filter)
    .populate('category', 'name')
    .populate('createdBy', 'name email')
    .sort(sort)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();

  return { products, pagination };
};

/**
 * Get a single product by ID.
 *
 * @param {string} productId
 * @returns {object} Product document
 */
export const getProduct = async (productId) => {
  const product = await Product.findById(productId)
    .populate('category', 'name')
    .populate('createdBy', 'name email');

  if (!product) {
    throw ApiError.notFound('Product not found');
  }

  return product;
};

/**
 * Update a product by ID.
 *
 * @param {string} productId
 * @param {object} updates
 * @returns {object} Updated product
 */
export const updateProduct = async (productId, updates) => {
  // Verify category if it's being updated
  if (updates.category) {
    const category = await Category.findById(updates.category);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }
  }

  const product = await Product.findByIdAndUpdate(productId, updates, {
    new: true,
    runValidators: true,
  })
    .populate('category', 'name')
    .populate('createdBy', 'name email');

  if (!product) {
    throw ApiError.notFound('Product not found');
  }

  return product;
};

/**
 * Delete a product by ID.
 *
 * @param {string} productId
 */
export const deleteProduct = async (productId) => {
  const product = await Product.findByIdAndDelete(productId);
  if (!product) {
    throw ApiError.notFound('Product not found');
  }
};
