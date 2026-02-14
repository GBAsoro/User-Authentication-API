const { verifyToken } = require('../utils/token');
const { errorResponse } = require('../utils/response');

/**
 * Authentication Middleware
 * Verifies JWT token and attaches user data to request
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'No token provided', 401);
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return errorResponse(res, 'No token provided', 401);
    }

    // Verify token
    const decoded = verifyToken(token);

    // Attach user data to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    // Pass JWT errors to error handler
    next(error);
  }
};

module.exports = authenticate;
