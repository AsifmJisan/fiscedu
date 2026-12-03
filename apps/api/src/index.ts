import path from 'node:path';
import dotenv from 'dotenv';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { sql } from './db/index.js';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import studentsRoutes from './routes/students.js';
import academicsRoutes from './routes/academics.js';
import financeRoutes from './routes/finance.js';
import publicRoutes from './routes/public.js';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const app = new Hono();

app.use('*', logger());
app.use(
  '/api/*',
  cors({
    origin: (origin) => origin || 'http://localhost:3005',
    credentials: true,
    allowMethods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
);

app.get('/health', async (c) => {
  try {
    await sql`select 1`;
    return c.json({ status: 'ok', service: 'fisc-hono-api', db: 'connected' });
  } catch (err) {
    return c.json({ status: 'error', db: String(err) }, 500);
  }
});

app.route('/api/auth', authRoutes);
app.route('/api/dashboard', dashboardRoutes);
app.route('/api/students', studentsRoutes);
app.route('/api/academics', academicsRoutes);
app.route('/api/finance', financeRoutes);
app.route('/api/public', publicRoutes);

const port = Number(process.env.PORT ?? process.env.API_PORT ?? 4005);
console.log(`FISC Hono API listening on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});
