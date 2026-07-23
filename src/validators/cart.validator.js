import { body, param } from 'express-validator';

export const cartIdParamValidator = [
  param('cartId')
    .isMongoId()
    .withMessage('Invalid cart ID'),
];

export const cartItemIdParamValidator = [
  param('cartItemId')
    .isMongoId()
    .withMessage('Invalid cart item ID'),
];

export const addCartItemValidator = [
  param('cartId')
    .isMongoId()
    .withMessage('Invalid cart ID'),

  body('product')
    .notEmpty()
    .withMessage('Product is required')
    .isMongoId()
    .withMessage('Product must be a valid ID'),

  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
];

export const updateCartItemValidator = [
  param('cartItemId')
    .isMongoId()
    .withMessage('Invalid cart item ID'),

  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
];
