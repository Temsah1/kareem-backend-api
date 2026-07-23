import * as productService from '../services/product.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';

/**
 * POST /api/products
 */
export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body, req.user._id);
  ApiResponse.created(res, { product }, 'Product created successfully');
});

/**
 * GET /api/products
 */
export const listProducts = asyncHandler(async (req, res) => {
  const { products, pagination } = await productService.listProducts(req.query);
  ApiResponse.paginated(res, { products }, pagination, 'Products retrieved successfully');
});

/**
 * GET /api/products/:id
 */
export const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProduct(req.params.id);
  ApiResponse.success(res, { product }, 'Product retrieved successfully');
});

/**
 * PATCH /api/products/:id
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  ApiResponse.success(res, { product }, 'Product updated successfully');
});

/**
 * DELETE /api/products/:id
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  ApiResponse.noContent(res);
});
