import { Router } from 'express';
import * as productController from '../controllers/product.controller.js';
import {
  createProductValidator,
  updateProductValidator,
  getProductValidator,
  deleteProductValidator,
  listProductsValidator,
} from '../validators/product.validator.js';
import validate from '../middleware/validate.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', listProductsValidator, validate, productController.listProducts);
router.get('/:id', getProductValidator, validate, productController.getProduct);

// Protected routes (admin only)
router.post(
  '/',
  authenticate,
  authorize('admin'),
  createProductValidator,
  validate,
  productController.createProduct
);

router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  updateProductValidator,
  validate,
  productController.updateProduct
);

router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  deleteProductValidator,
  validate,
  productController.deleteProduct
);

export default router;
