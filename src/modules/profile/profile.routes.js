const express = require('express');
const profileController = require('./profile.controller');
const authenticate = require('../../middlewares/auth.middleware');
const { validate, updateUserSchema } = require('../user/user.validation');

const router = express.Router();

/**
 * Profile Routes - Protected
 * All routes require authentication
 */

// GET /api/profile - Get authenticated user's profile
router.get('/', authenticate, profileController.getProfile);

// PUT /api/profile - Update authenticated user's profile
router.put('/', authenticate, validate(updateUserSchema), profileController.updateProfile);

module.exports = router;
