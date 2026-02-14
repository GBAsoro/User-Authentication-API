const authService = require('./auth.service');
const { successResponse } = require('../../utils/response');

/**
 * Auth Controller - Authentication HTTP Handling
 * Handles ONLY authentication endpoints (register, login)
 */

/**
 * Register a new user
 * POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;

    const result = await authService.register({ email, password, name });

    return successResponse(
      res,
      'User registered successfully',
      result,
      201
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const result = await authService.login({ email, password });

    return successResponse(
      res,
      'Login successful',
      result
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
