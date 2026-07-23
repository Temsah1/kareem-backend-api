import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

/**
 * Connect to SQLite database via Prisma.
 */
export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log('✅ SQLite database connected successfully via Prisma');
  } catch (error) {
    console.error('❌ SQLite connection failed:', error.message);
    process.exit(1);
  }
};
