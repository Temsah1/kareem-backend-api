/**
 * Custom operational error class for the API.
 * Extends the native Error with an HTTP status code and operational flag.
 */
class ApiError extends Error {
  /**
   * @param {string} message - Human-readable error message
   * @param {number} statusCode - HTTP status code (e.g. 400, 404, 500)
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }

  // --------------- Factory Methods ---------------

  static badRequest(message = 'Bad request') {
    return new ApiError(message, 400);
  }

  static unauthorized(message = 'Unauthorized') {
    return new ApiError(message, 401);
  }

  static forbidden(message = 'Forbidden') {
    return new ApiError(message, 403);
  }

  static notFound(message = 'Resource not found') {
    return new ApiError(message, 404);
  }

  static conflict(message = 'Conflict') {
    return new ApiError(message, 409);
  }

  static unprocessable(message = 'Unprocessable entity') {
    return new ApiError(message, 422);
  }

  static internal(message = 'Internal server error') {
    return new ApiError(message, 500);
  }
}

export default ApiError;
