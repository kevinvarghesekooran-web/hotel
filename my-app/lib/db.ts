import { Pool } from "pg";

declare global {
  var __aureliaPgPool: Pool | undefined;
}

/**
 * Returns a shared PostgreSQL connection pool configured from `DATABASE_URL`.
 */
export function getDbPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured in .env");
  }

  if (!globalThis.__aureliaPgPool) {
    globalThis.__aureliaPgPool = new Pool({ connectionString });
  }

  return globalThis.__aureliaPgPool;
}
