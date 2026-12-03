import path from 'node:path';
import dotenv from 'dotenv';
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as schema from './schema.js';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const connectionString =
  process.env.DATABASE_URL ??
  'postgresql://fasc_admin:fasc_secret_2026@localhost:5433/fasc_school';

export const sql = postgres(connectionString, { max: 10 });
export const db = drizzle(sql, { schema });
export * from './schema.js';
