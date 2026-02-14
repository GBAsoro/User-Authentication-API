const { errorResponse } = require('../utils/response');

/**
 * Role-Based Authorization Middleware
 * Checks if authenticated user has required role(s)
 * Must be used after authenticate middleware
 */

/**
 * Factory function to create role checking middleware
 * @param {string[]} allowedRoles - Array of allowed roles (e.g., ['ADMIN'])
 * @returns {Function} Express middleware function
 */
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    try {
      // Ensure user is authenticated (should be set by auth middleware)
      if (!req.user) {
        return errorResponse(res, 'Authentication required', 401);
      }

      // Check if user has required role
      if (!req.user.role) {
        return errorResponse(res, 'User role not found', 403);
      }

      // Verify user role is in allowed roles
      if (!allowedRoles.includes(req.user.role)) {
        return errorResponse(
          res,
          'Access denied. Insufficient permissions.',
          403
        );
      }

      // User has required role, proceed
      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = checkRole;
