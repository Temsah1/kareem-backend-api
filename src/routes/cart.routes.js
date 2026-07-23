import { Router } from 'express';
import * as cartController from '../controllers/cart.controller.js';
import {
  cartIdParamValidator,
  cartItemIdParamValidator,
  addCartItemValidator,
  updateCartItemValidator,
} from '../validators/cart.validator.js';
import validate from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';

const cartRouter = Router({ caseSensitive: true });
const camelCartItemRouter = Router({ caseSensitive: true });
const lowerCartItemRouter = Router({ caseSensitive: true });

// All cart routes require authentication
cartRouter.use(authenticate);
camelCartItemRouter.use(authenticate);
lowerCartItemRouter.use(authenticate);

// --------------- Cart Routes (/api/cart) ---------------
cartRouter.post('/', cartController.createCart);
cartRouter.delete('/', cartController.deleteCart);

// --------------- CamelCase Cart Item Routes (/api/cartItems) ---------------
camelCartItemRouter.post(
  '/:cartId',
  addCartItemValidator,
  validate,
  cartController.addCartItem
);

camelCartItemRouter.get(
  '/:cartId',
  cartIdParamValidator,
  validate,
  cartController.getCartItems
);

camelCartItemRouter.patch(
  '/:cartItemId',
  updateCartItemValidator,
  validate,
  cartController.updateCartItem
);

// --------------- Lowercase Cart Item Routes (/api/cartitems) ---------------
lowerCartItemRouter.get(
  '/:cartItemId',
  cartItemIdParamValidator,
  validate,
  cartController.getCartItem
);

export { cartRouter, camelCartItemRouter, lowerCartItemRouter };

