# Future International School & College (FISC) Portal

A modern, mobile-first School Management & Academic Portal built with **Next.js (App Router)**, **Hono**, and **Docker PostgreSQL**.

## Stack
- **Frontend**: Next.js, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Hono REST API, Drizzle ORM, Zod, JWT (`jose`)
- **Database**: PostgreSQL 16 (via Docker Compose)

## Quick Start
```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:push
pnpm db:seed
pnpm dev
```
- Web App: http://localhost:3005
- Public School Landing Page: http://localhost:3005/school
- Hono API: http://localhost:4005/health
