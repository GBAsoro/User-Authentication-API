const express = require('express');
const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/user/user.routes');
const adminRoutes = require('../modules/admin/admin.routes');
const profileRoutes = require('../modules/profile/profile.routes');

const router = express.Router();

/**
 * Centralized Route Management
 */

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes (public)
router.use('/auth', authRoutes);

// User routes (authenticated)
router.use('/users', userRoutes);

// Admin routes (admin only)
router.use('/admin', adminRoutes);

// Profile routes (authenticated user's own profile)
router.use('/profile', profileRoutes);

module.exports = router;
