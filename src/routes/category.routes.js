import { Router } from 'express';
import * as categoryController from '../controllers/category.controller.js';
import {
  createCategoryValidator,
  updateCategoryValidator,
  getCategoryValidator,
  deleteCategoryValidator,
} from '../validators/category.validator.js';
import validate from '../middleware/validate.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', categoryController.listCategories);
router.get('/:id', getCategoryValidator, validate, categoryController.getCategory);

// Protected routes (admin only)
router.post(
  '/',
  authenticate,
  authorize('admin'),
  createCategoryValidator,
  validate,
  categoryController.createCategory
);

router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  updateCategoryValidator,
  validate,
  categoryController.updateCategory
);

router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  deleteCategoryValidator,
  validate,
  categoryController.deleteCategory
);

export default router;
