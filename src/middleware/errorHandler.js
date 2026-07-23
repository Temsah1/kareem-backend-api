import ApiError from '../utils/ApiError.js';

/**
 * 404 handler — catches requests that don't match any route.
 */
export const notFoundHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
};

/**
 * Global error handler — centralised error formatting.
 * Maps known error types (Mongoose, JWT, validation) to structured JSON responses.
 */
// eslint-disable-next-line no-unused-vars
export const globalErrorHandler = (err, _req, res, _next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // ---- Mongoose bad ObjectId ----
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // ---- Mongoose duplicate key ----
  else if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {}).join(', ');
    message = `Duplicate value for field: ${field || 'unknown'}. Please use another value.`;
  }

  // ---- Mongoose validation error ----
  else if (err.name === 'ValidationError') {
    statusCode = 422;
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    message = messages.join('. ');
  }

  // ---- JWT errors ----
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token.';
  }
  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token has expired.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
