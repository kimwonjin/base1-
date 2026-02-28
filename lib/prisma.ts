// src/lib/prisma.ts

import {PrismaClient} from '@prisma/client';

const globalForPrisma = global as unknown as {prisma: PrismaClient};

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // DB에서 어떤 일이 일어나는지 터미널에서 볼 수 있게 해줍니다.
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
