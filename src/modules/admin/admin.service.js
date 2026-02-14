const bcrypt = require('bcryptjs');
const userRepository = require('../../repositories/user.repository');

/**
 * Admin Service - Business Logic for Admin Operations
 * Handles admin-only operations like user creation and management
 */

/**
 * Create a new user (Admin only)
 * @param {Object} userData - User data including role
 * @returns {Promise<Object>} Created user
 */
const createUser = async ({ email, password, name, role = 'USER' }) => {
  // Check if user already exists
  const existingUser = await userRepository.findUserByEmail(email);
  if (existingUser) {
    const error = new Error('Email already exists');
    error.statusCode = 409;
    throw error;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user with specified role
  const user = await userRepository.createUser({
    email,
    password: hashedPassword,
    name: name || null,
    role,
  });

  return user;
};

/**
 * Get all users (Admin view with full details)
 * @returns {Promise<Object>} Users and statistics
 */
const getAllUsers = async () => {
  const users = await userRepository.getAllUsers();
  const totalCount = await userRepository.countUsers();
  
  // Count users by role
  const adminCount = users.filter(u => u.role === 'ADMIN').length;
  const userCount = users.filter(u => u.role === 'USER').length;

  return {
    users,
    statistics: {
      total: totalCount,
      admins: adminCount,
      regularUsers: userCount,
    },
  };
};

/**
 * Delete user by ID (Admin only)
 * @param {String} id - User ID
 * @param {Object} requestingAdmin - Admin making the request
 * @returns {Promise<Object>} Deleted user info
 */
const deleteUser = async (id, requestingAdmin) => {
  // Prevent admin from deleting themselves
  if (id === requestingAdmin.id) {
    const error = new Error('Cannot delete your own account');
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

/**
 * Update user role (Admin only)
 * @param {String} id - User ID
 * @param {String} newRole - New role (ADMIN or USER)
 * @returns {Promise<Object>} Updated user
 */
const updateUserRole = async (id, newRole) => {
  // Check if user exists
  const existingUser = await userRepository.findUserById(id);
  if (!existingUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  // Update role
  const updatedUser = await userRepository.updateUser(id, { role: newRole });
  
  return updatedUser;
};

module.exports = {
  createUser,
  getAllUsers,
  deleteUser,
  updateUserRole,
};
