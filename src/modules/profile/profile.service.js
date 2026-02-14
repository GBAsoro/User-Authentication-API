const userRepository = require('../../repositories/user.repository');

/**
 * Profile Service - User Profile Business Logic
 * Handles authenticated user's own profile operations
 */

/**
 * Get authenticated user's profile
 * @param {String} userId - Authenticated user's ID
 * @returns {Promise<Object>} User profile
 */
const getProfile = async (userId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return user;
};

/**
 * Update authenticated user's profile
 * @param {String} userId - Authenticated user's ID
 * @param {Object} updateData - Profile data to update
 * @returns {Promise<Object>} Updated user profile
 */
const updateProfile = async (userId, updateData) => {
  const bcrypt = require('bcryptjs');

  // Check if user exists
  const existingUser = await userRepository.findUserById(userId);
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

  // Users cannot change their own role via profile
  delete updateData.role;

  // Update profile
  const updatedUser = await userRepository.updateUser(userId, updateData);

  return updatedUser;
};

module.exports = {
  getProfile,
  updateProfile,
};
