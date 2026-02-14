const { Prisma } = require('@prisma/client');
const { errorResponse } = require('../utils/response');

/**
 * Centralized Error Handling Middleware
 * Handles all errors and returns consistent error responses
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Prisma unique constraint violation (duplicate email)
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return errorResponse(res, 'Email already exists', 409);
    }
    if (err.code === 'P2025') {
      return errorResponse(res, 'Record not found', 404);
    }
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 'Invalid token', 401);
  }
  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 'Token expired', 401);
  }

  // Validation errors (from express-validator)
  if (err.type === 'validation') {
    return errorResponse(res, 'Validation failed', 400, err.errors);
  }

  // Custom application errors
  if (err.statusCode) {
    return errorResponse(res, err.message, err.statusCode);
  }

  // Generic server error
  return errorResponse(
    res,
    process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
    500
  );
};

module.exports = errorHandler;
