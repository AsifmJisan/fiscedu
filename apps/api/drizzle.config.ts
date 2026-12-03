import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'postgresql://fasc_admin:fasc_secret_2026@localhost:5433/fasc_school',
  },
});
