const express = require('express');
const routes = require('./routes');
const errorHandler = require('./middlewares/error.middleware');

/**
 * Express Application Configuration
 * Configures middleware and routes
 */

const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS headers (basic setup)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

// API routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'User Authentication API with Role-Based Access Control',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET /api/profile (protected)',
      users: {
        getAll: 'GET /api/users (protected)',
        getById: 'GET /api/users/:id (protected)',
        update: 'PUT /api/users/:id (protected)',
        delete: 'DELETE /api/users/:id (protected)',
      },
      admin: {
        createUser: 'POST /api/admin/users (admin only)',
        getAllUsers: 'GET /api/admin/users (admin only)',
        deleteUser: 'DELETE /api/admin/users/:id (admin only)',
      },
    },
    roles: {
      ADMIN: 'Full access to all endpoints including user management',
      USER: 'Access to own profile and standard endpoints',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
