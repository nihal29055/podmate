// Prisma Client Singleton Stub for production readiness
declare global {
  // eslint-disable-next-line no-var
  var prisma: any | undefined;
}

export const prisma = globalThis.prisma || null;

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

export default prisma;

