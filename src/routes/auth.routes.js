import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { signupValidator, loginValidator } from '../validators/auth.validator.js';
import validate from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/signup', signupValidator, validate, authController.signup);
router.post('/login', loginValidator, validate, authController.login);
router.post('/logout', authenticate, authController.logout);

export default router;
