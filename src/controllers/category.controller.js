import * as categoryService from '../services/category.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';

/**
 * POST /api/categories
 */
export const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  ApiResponse.created(res, { category }, 'Category created successfully');
});

/**
 * GET /api/categories
 */
export const listCategories = asyncHandler(async (_req, res) => {
  const categories = await categoryService.listCategories();
  ApiResponse.success(res, { categories }, 'Categories retrieved successfully');
});

/**
 * GET /api/categories/:id
 */
export const getCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategory(req.params.id);
  ApiResponse.success(res, { category }, 'Category retrieved successfully');
});

/**
 * PATCH /api/categories/:id
 */
export const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  ApiResponse.success(res, { category }, 'Category updated successfully');
});

/**
 * DELETE /api/categories/:id
 */
export const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  ApiResponse.noContent(res);
});
