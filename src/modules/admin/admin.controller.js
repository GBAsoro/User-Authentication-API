const adminService = require('./admin.service');
const { successResponse } = require('../../utils/response');

/**
 * Admin Controller - Admin-only operations
 * Handles user management operations for administrators
 */

/**
 * Create a new user (Admin only)
 * POST /api/admin/users
 */
const createUser = async (req, res, next) => {
  try {
    const { email, password, name, role } = req.body;

    const user = await adminService.createUser({
      email,
      password,
      name,
      role,
    });

    return successResponse(
      res,
      'User created successfully',
      { user },
      201
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get all users with statistics (Admin only)
 * GET /api/admin/users
 */
const getAllUsers = async (req, res, next) => {
  try {
    const result = await adminService.getAllUsers();

    return successResponse(
      res,
      'Users retrieved successfully',
      result
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Delete user by ID (Admin only)
 * DELETE /api/admin/users/:id
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    await adminService.deleteUser(id, req.user);

    return successResponse(
      res,
      'User deleted successfully'
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Update user role (Admin only)
 * PATCH /api/admin/users/:id/role
 */
const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const user = await adminService.updateUserRole(id, role);

    return successResponse(
      res,
      'User role updated successfully',
      { user }
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  deleteUser,
  updateUserRole,
};
