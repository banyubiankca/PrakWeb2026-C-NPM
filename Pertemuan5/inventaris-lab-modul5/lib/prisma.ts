import { PrismaClient } from "@prisma/client";

// Singleton agar tidak membuat koneksi baru setiap hot-reload saat development
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
