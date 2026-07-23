import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import productRoutes from './product.routes.js';
import categoryRoutes from './category.routes.js';
import { cartRouter, camelCartItemRouter, lowerCartItemRouter } from './cart.routes.js';

/**
 * Mount all route groups on the Express app.
 *
 * @param {import('express').Express} app
 */
export const mountRoutes = (app) => {
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/cart', cartRouter);
  app.use('/api/cartItems', camelCartItemRouter);
  app.use('/api/cartitems', lowerCartItemRouter);
};
