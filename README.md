# SmartDay AI

Monorepo for the SmartDay AI productivity application.

## Setup

- Requires Node.js and pnpm.
- Copy `.env.example` to `.env` and fill in credentials.

## Scripts

```bash
pnpm install
pnpm --filter web dev    # start Next.js frontend
pnpm --filter api dev    # start Fastify backend
pnpm test                # run tests
```

## Packages

- `apps/web` – Next.js 14 frontend with Tailwind and shadcn/ui.
- `apps/api` – Fastify backend with Prisma and Google integrations.
- `packages/ui` – Shared UI components.
- `packages/contracts` – Shared zod schemas and API contracts.

## Seed

A placeholder script is provided at `scripts/seed-demo.ts` to populate demo data.
