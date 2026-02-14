const express = require('express');
const authController = require('./auth.controller');
const {
  registerSchema,
  loginSchema,
  validate,
} = require('./auth.validation');

const router = express.Router();

/**
 * Auth Routes
 */

// POST /api/auth/register - Register new user
router.post(
  '/register',
  validate(registerSchema),
  authController.register
);

// POST /api/auth/login - Login user
router.post(
  '/login',
  validate(loginSchema),
  authController.login
);

module.exports = router;
