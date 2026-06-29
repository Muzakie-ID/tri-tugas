import { PrismaClient } from "@prisma/client";
//#region src/lib/prisma.ts
var globalForPrisma = globalThis;
var prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
//#endregion
export { prisma as t };
