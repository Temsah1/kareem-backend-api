import { validationResult } from 'express-validator';

/**
 * Middleware that runs express-validator checks and returns 422
 * with structured errors if validation fails.
 *
 * Usage: router.post('/endpoint', [...validators], validate, controller);
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
        value: err.value,
      })),
    });
  }

  next();
};

export default validate;
