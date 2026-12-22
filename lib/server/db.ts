import "server-only";
import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;

const globalForDb = globalThis as unknown as { leadsSql?: Sql };

export const isDatabaseConfigured = () => Boolean(process.env.DATABASE_URL);

/** Shared connection pool. Reused across hot reloads in development. */
export function getSql(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  // prepare: false keeps the client compatible with transaction-mode poolers (Neon, Supabase, PgBouncer).
  globalForDb.leadsSql ??= postgres(url, { max: 5, idle_timeout: 20, prepare: false, onnotice: () => {} });
  return globalForDb.leadsSql;
}
