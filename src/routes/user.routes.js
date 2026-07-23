import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { updateUserValidator } from '../validators/user.validator.js';
import validate from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/', userController.getUser);
router.patch('/', updateUserValidator, validate, userController.updateUser);

export default router;
