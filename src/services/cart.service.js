import { Cart, CartItem, Product } from '../models/index.js';
import ApiError from '../utils/ApiError.js';

// --------------- Helper: Recalculate Cart Total ---------------

/**
 * Recalculate and persist the cart's totalPrice from its items.
 *
 * @param {string} cartId
 * @returns {object} Updated cart
 */
const recalculateCartTotal = async (cartId) => {
  const items = await CartItem.find({ cart: cartId });
  const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0);

  const cart = await Cart.findByIdAndUpdate(
    cartId,
    { totalPrice },
    { new: true }
  );

  return cart;
};

// --------------- Cart Operations ---------------

/**
 * Create a cart for the authenticated user.
 * One cart per user — returns existing cart if already created.
 *
 * @param {string} userId
 * @returns {object} Cart document
 */
export const createCart = async (userId) => {
  const existingCart = await Cart.findOne({ user: userId });
  if (existingCart) {
    throw ApiError.conflict('Cart already exists for this user');
  }

  const cart = await Cart.create({ user: userId });
  return cart;
};

/**
 * Delete the authenticated user's cart and all its items.
 *
 * @param {string} userId
 */
export const deleteCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw ApiError.notFound('Cart not found');
  }

  // Cascade delete all cart items
  await CartItem.deleteMany({ cart: cart._id });
  await Cart.findByIdAndDelete(cart._id);
};

// --------------- CartItem Operations ---------------

/**
 * Add an item to a cart. Calculates subtotal automatically.
 *
 * @param {string} cartId
 * @param {{ product: string, quantity: number }} data
 * @param {string} userId - The requesting user's ID (for ownership check)
 * @returns {object} Created cart item
 */
export const addCartItem = async (cartId, data, userId) => {
  // Verify cart exists and belongs to user
  const cart = await Cart.findById(cartId);
  if (!cart) {
    throw ApiError.notFound('Cart not found');
  }
  if (cart.user.toString() !== userId) {
    throw ApiError.forbidden('You do not have access to this cart');
  }

  // Verify product exists and is in stock
  const product = await Product.findById(data.product);
  if (!product) {
    throw ApiError.notFound('Product not found');
  }
  if (product.stock < data.quantity) {
    throw ApiError.badRequest(
      `Insufficient stock. Available: ${product.stock}`
    );
  }

  // Check if product already in cart
  const existingItem = await CartItem.findOne({
    cart: cartId,
    product: data.product,
  });
  if (existingItem) {
    throw ApiError.conflict(
      'Product already in cart. Use PATCH to update quantity.'
    );
  }

  const subtotal = product.price * data.quantity;

  const cartItem = await CartItem.create({
    cart: cartId,
    product: data.product,
    quantity: data.quantity,
    subtotal,
  });

  await recalculateCartTotal(cartId);

  return cartItem.populate('product', 'title price image');
};

/**
 * Get all items in a cart.
 *
 * @param {string} cartId
 * @param {string} userId - The requesting user's ID
 * @returns {{ cart: object, items: object[] }}
 */
export const getCartItems = async (cartId, userId) => {
  const cart = await Cart.findById(cartId);
  if (!cart) {
    throw ApiError.notFound('Cart not found');
  }
  if (cart.user.toString() !== userId) {
    throw ApiError.forbidden('You do not have access to this cart');
  }

  const items = await CartItem.find({ cart: cartId })
    .populate('product', 'title price image stock')
    .lean();

  return { cart, items };
};

/**
 * Get a single cart item by ID.
 *
 * @param {string} cartItemId
 * @param {string} userId
 * @returns {object} Cart item
 */
export const getCartItem = async (cartItemId, userId) => {
  const cartItem = await CartItem.findById(cartItemId).populate(
    'product',
    'title price image stock'
  );

  if (!cartItem) {
    throw ApiError.notFound('Cart item not found');
  }

  // Verify ownership via cart
  const cart = await Cart.findById(cartItem.cart);
  if (!cart || cart.user.toString() !== userId) {
    throw ApiError.forbidden('You do not have access to this cart item');
  }

  return cartItem;
};

/**
 * Update a cart item's quantity. Recalculates subtotal and cart total.
 *
 * @param {string} cartItemId
 * @param {{ quantity: number }} data
 * @param {string} userId
 * @returns {object} Updated cart item
 */
export const updateCartItem = async (cartItemId, data, userId) => {
  const cartItem = await CartItem.findById(cartItemId);
  if (!cartItem) {
    throw ApiError.notFound('Cart item not found');
  }

  // Verify ownership via cart
  const cart = await Cart.findById(cartItem.cart);
  if (!cart || cart.user.toString() !== userId) {
    throw ApiError.forbidden('You do not have access to this cart item');
  }

  // Verify stock
  const product = await Product.findById(cartItem.product);
  if (!product) {
    throw ApiError.notFound('Product no longer exists');
  }
  if (product.stock < data.quantity) {
    throw ApiError.badRequest(
      `Insufficient stock. Available: ${product.stock}`
    );
  }

  cartItem.quantity = data.quantity;
  cartItem.subtotal = product.price * data.quantity;
  await cartItem.save();

  await recalculateCartTotal(cartItem.cart);

  return cartItem.populate('product', 'title price image');
};
