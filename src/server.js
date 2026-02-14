require('dotenv').config();
const app = require('./app');
const { getPrismaClient, disconnectPrisma } = require('./config/database');

const PORT = process.env.PORT || 5000;

/**
 * Start Server
 */
const startServer = async () => {
  try {
    // Test database connection
    const prisma = getPrismaClient();
    await prisma.$connect();
    console.log('[OK] Database connected successfully');

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log(`[OK] Server running on port ${PORT}`);
         });

    // Graceful shutdown
    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      
      server.close(async () => {
        console.log('[OK] HTTP server closed');
        await disconnectPrisma();
        process.exit(0);
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        console.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
