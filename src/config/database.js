const { PrismaClient } = require('@prisma/client');

// Singleton Prisma Client instance
let prisma;

/**
 * Get Prisma Client instance (Singleton pattern)
 * Ensures only one instance exists throughout the application
 */
const getPrismaClient = () => {
  if (!prisma) {
    prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
  }
  return prisma;
};

/**
 * Disconnect Prisma Client
 * Used for graceful shutdown
 */
const disconnectPrisma = async () => {
  if (prisma) {
    await prisma.$disconnect();
    console.log('Database disconnected');
  }
};

module.exports = {
  getPrismaClient,
  disconnectPrisma,
};
