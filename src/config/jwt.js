/**
 * JWT Configuration
 * Centralized JWT settings from environment variables
 */

const jwtConfig = {
  secret: process.env.JWT_SECRET,
  expiresIn: '1d', // Token expires in 1 hour
};

module.exports = jwtConfig;
