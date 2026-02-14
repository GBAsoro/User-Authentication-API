const express = require('express');
const userController = require('./user.controller');
const { validate, updateUserSchema } = require('./user.validation');
const authenticate = require('../../middlewares/auth.middleware');

const router = express.Router();

/**
 * User Routes
 * All routes require authentication
 */

// GET /api/users - Get all users
router.get('/', authenticate, userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', authenticate, userController.getUserById);

// PUT /api/users/:id - Update user
router.put('/:id', authenticate, validate(updateUserSchema), userController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/:id', authenticate, userController.deleteUser);

module.exports = router;
