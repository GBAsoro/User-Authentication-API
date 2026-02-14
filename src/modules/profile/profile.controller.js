const profileService = require('./profile.service');
const { successResponse } = require('../../utils/response');

/**
 * Profile Controller - User Profile HTTP Handling
 * Handles authenticated user's profile operations
 */

/**
 * Get authenticated user's profile
 * GET /api/profile
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await profileService.getProfile(req.user.id);

    return successResponse(
      res,
      'Profile retrieved successfully',
      { user }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Update authenticated user's profile
 * PUT /api/profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const updateData = req.body;

    const user = await profileService.updateProfile(req.user.id, updateData);

    return successResponse(
      res,
      'Profile updated successfully',
      { user }
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
};
