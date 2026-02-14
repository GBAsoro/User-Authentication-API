const bcrypt = require('bcryptjs');
const userRepository = require('../../repositories/user.repository');

/**
 * User Service - Business Logic for User Operations
 * Handles user CRUD operations with proper authorization checks
 */

/**
 * Get all users
 * @returns {Promise<Array>} Array of all users
 */
const getAllUsers = async () => {
  return await userRepository.getAllUsers();
};

/**
 * Get user by ID
 * @param {String} id - User ID
 * @returns {Promise<Object>} User object
 */
const getUserById = async (id) => {
  const user = await userRepository.findUserById(id);
  
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  
  return user;
};

/**
 * Update user
 * @param {String} id - User ID
 * @param {Object} updateData - Data to update
 * @param {Object} requestingUser - User making the request
 * @returns {Promise<Object>} Updated user
 */
const updateUser = async (id, updateData, requestingUser) => {
  // Authorization check: Users can only update themselves unless they're admin
  if (requestingUser.id !== id && requestingUser.role !== 'ADMIN') {
    const error = new Error('You can only update your own profile');
    error.statusCode = 403;
    throw error;
  }

  // Check if user exists
  const existingUser = await userRepository.findUserById(id);
  if (!existingUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  // If email is being updated, check for uniqueness
  if (updateData.email && updateData.email !== existingUser.email) {
    const emailExists = await userRepository.findUserByEmail(updateData.email);
    if (emailExists) {
      const error = new Error('Email already exists');
      error.statusCode = 409;
      throw error;
    }
  }

  // Hash password if it's being updated
  if (updateData.password) {
    updateData.password = await bcrypt.hash(updateData.password, 10);
  }

  // Non-admin users cannot change their role
  if (requestingUser.role !== 'ADMIN' && updateData.role) {
    delete updateData.role;
  }

  // Update user
  const updatedUser = await userRepository.updateUser(id, updateData);
  
  return updatedUser;
};

/**
 * Delete user
 * @param {String} id - User ID
 * @param {Object} requestingUser - User making the request
 * @returns {Promise<Object>} Deleted user info
 */
const deleteUser = async (id, requestingUser) => {
  // Authorization check: Users can only delete themselves unless they're admin
  if (requestingUser.id !== id && requestingUser.role !== 'ADMIN') {
    const error = new Error('You can only delete your own account');
    error.statusCode = 403;
    throw error;
  }

  // Prevent users from deleting themselves (only admins can delete any account)
  if (requestingUser.id === id && requestingUser.role !== 'ADMIN') {
    const error = new Error('Cannot delete your own account. Contact an administrator.');
    error.statusCode = 400;
    throw error;
  }

  // Check if user exists
  const existingUser = await userRepository.findUserById(id);
  if (!existingUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  // Delete user
  const deletedUser = await userRepository.deleteUser(id);
  
  return deletedUser;
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
