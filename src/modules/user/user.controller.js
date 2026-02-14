const userService = require('./user.service');
const { successResponse } = require('../../utils/response');

/**
 * User Controller - HTTP Request/Response Handling
 * Handles user CRUD operations
 */

/**
 * Get all users
 * GET /api/users
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();

    return successResponse(
      res,
      'Users retrieved successfully',
      { users, count: users.length }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get user by ID
 * GET /api/users/:id
 */
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);

    return successResponse(
      res,
      'User retrieved successfully',
      { user }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Update user
 * PUT /api/users/:id
 */
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const user = await userService.updateUser(id, updateData, req.user);

    return successResponse(
      res,
      'User updated successfully',
      { user }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Delete user
 * DELETE /api/users/:id
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    await userService.deleteUser(id, req.user);

    return successResponse(
      res,
      'User deleted successfully'
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
