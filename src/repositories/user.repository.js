const { getPrismaClient } = require('../config/database');

const prisma = getPrismaClient();

/**
 * User Repository - Centralized Database Operations
 * Single source of truth for all user-related database queries
 * Used by: auth, user, admin, and profile modules
 */

/**
 * Create a new user
 * @param {Object} userData - User data (email, password, name, role)
 * @returns {Promise<Object>} Created user (without password)
 */
const createUser = async (userData) => {
  return await prisma.user.create({
    data: userData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

/**
 * Find user by email (includes password for authentication)
 * @param {String} email - User email
 * @returns {Promise<Object|null>} User object with password or null
 */
const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

/**
 * Find user by ID (without password)
 * @param {String} id - User ID
 * @returns {Promise<Object|null>} User object (without password) or null
 */
const findUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

/**
 * Find user by ID (with password - for internal use only)
 * @param {String} id - User ID
 * @returns {Promise<Object|null>} User object with password or null
 */
const findUserByIdWithPassword = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

/**
 * Get all users (without passwords)
 * @returns {Promise<Array>} Array of all users
 */
const getAllUsers = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
};

/**
 * Update user by ID
 * @param {String} id - User ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated user (without password)
 */
const updateUser = async (id, updateData) => {
  return await prisma.user.update({
    where: { id },
    data: updateData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

/**
 * Delete user by ID
 * @param {String} id - User ID
 * @returns {Promise<Object>} Deleted user info (without password)
 */
const deleteUser = async (id) => {
  return await prisma.user.delete({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });
};

/**
 * Count total users
 * @returns {Promise<Number>} Total number of users
 */
const countUsers = async () => {
  return await prisma.user.count();
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByIdWithPassword,
  getAllUsers,
  updateUser,
  deleteUser,
  countUsers,
};
