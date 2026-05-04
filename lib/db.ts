import 'server-only';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const globalForDb = globalThis as unknown as { __almanac_pool?: Pool };

const pool =
  globalForDb.__almanac_pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });

if (!globalForDb.__almanac_pool) {
  globalForDb.__almanac_pool = pool;
}

export const db = drizzle(pool, { schema });
export { schema };
