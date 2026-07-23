/**
 * Wraps an async route handler so that rejected promises are
 * automatically forwarded to Express's error-handling middleware.
 *
 * @param {Function} fn - Async Express route handler (req, res, next)
 * @returns {Function}
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
