const express = require('express');
const adminController = require('./admin.controller');
const { validate, createUserSchema } = require('./admin.validation');
const authenticate = require('../../middlewares/auth.middleware');
const checkRole = require('../../middlewares/role.middleware');

const router = express.Router();

/**
 * Admin Routes
 * All routes require authentication and ADMIN role
 */

// Middleware: All admin routes require authentication and ADMIN role
router.use(authenticate);
router.use(checkRole(['ADMIN']));

// POST /api/admin/users - Create new user
router.post(
  '/users',
  validate(createUserSchema),
  adminController.createUser
);

// GET /api/admin/users - Get all users with statistics
router.get('/users', adminController.getAllUsers);

// DELETE /api/admin/users/:id - Delete user by ID
router.delete('/users/:id', adminController.deleteUser);

// PATCH /api/admin/users/:id/role - Update user role
router.patch('/users/:id/role', adminController.updateUserRole);

module.exports = router;
