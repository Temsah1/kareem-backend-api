import { body, param, query } from 'express-validator';

export const createProductValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 2, max: 200 })
    .withMessage('Title must be between 2 and 200 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ gt: 0 })
    .withMessage('Price must be greater than 0'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),

  body('image')
    .optional()
    .trim()
    .isURL()
    .withMessage('Image must be a valid URL'),

  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isMongoId()
    .withMessage('Category must be a valid ID'),
];

export const updateProductValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product ID'),

  body('title')
    .optional()
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Title must be between 2 and 200 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),

  body('price')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Price must be greater than 0'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),

  body('image')
    .optional()
    .trim()
    .isURL()
    .withMessage('Image must be a valid URL'),

  body('category')
    .optional()
    .isMongoId()
    .withMessage('Category must be a valid ID'),
];

export const getProductValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product ID'),
];

export const deleteProductValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product ID'),
];

export const listProductsValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),

  query('sort')
    .optional()
    .isIn(['price', '-price', 'createdAt', '-createdAt', 'title', '-title'])
    .withMessage('Sort must be one of: price, -price, createdAt, -createdAt, title, -title'),

  query('category')
    .optional()
    .isMongoId()
    .withMessage('Category filter must be a valid ID'),

  query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search query must be between 1 and 100 characters'),
];
