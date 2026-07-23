import * as cartService from '../services/cart.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';

// --------------- Cart ---------------

/**
 * POST /api/cart
 */
export const createCart = asyncHandler(async (req, res) => {
  const cart = await cartService.createCart(req.user._id);
  ApiResponse.created(res, { cart }, 'Cart created successfully');
});

/**
 * DELETE /api/cart
 */
export const deleteCart = asyncHandler(async (req, res) => {
  await cartService.deleteCart(req.user._id);
  ApiResponse.noContent(res);
});

// --------------- Cart Items ---------------

/**
 * POST /api/cartItems/:cartId
 */
export const addCartItem = asyncHandler(async (req, res) => {
  const cartItem = await cartService.addCartItem(
    req.params.cartId,
    req.body,
    req.user._id.toString()
  );
  ApiResponse.created(res, { cartItem }, 'Item added to cart successfully');
});

/**
 * GET /api/cartItems/:cartId   (get all items of a cart)
 */
export const getCartItems = asyncHandler(async (req, res) => {
  const { cart, items } = await cartService.getCartItems(
    req.params.cartId,
    req.user._id.toString()
  );
  ApiResponse.success(res, { cart, items }, 'Cart items retrieved successfully');
});

/**
 * GET /api/cartItems/:cartItemId   (get a single item)
 */
export const getCartItem = asyncHandler(async (req, res) => {
  const cartItem = await cartService.getCartItem(
    req.params.cartItemId,
    req.user._id.toString()
  );
  ApiResponse.success(res, { cartItem }, 'Cart item retrieved successfully');
});

/**
 * PATCH /api/cartItems/:cartItemId
 */
export const updateCartItem = asyncHandler(async (req, res) => {
  const cartItem = await cartService.updateCartItem(
    req.params.cartItemId,
    req.body,
    req.user._id.toString()
  );
  ApiResponse.success(res, { cartItem }, 'Cart item updated successfully');
});
