# Robert's Tarot — Next.js 14 Scaffold

Production-ready scaffold for a tarot reading site with bookings, Stripe, Auth.js, Prisma, and WebRTC video.

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS + lightweight shadcn-style UI stubs
- Zod, Zustand
- Prisma + PostgreSQL
- Auth.js (NextAuth) Credentials + Google
- Stripe Checkout + Webhooks
- WebRTC (LiveKit tokens) + optional P2P signaling server

## Getting Started

1) Install deps

```powershell
pnpm install
```

2) Copy env

```powershell
Copy-Item .env.example .env
```

3) Push DB schema and seed

```powershell
pnpm db:generate; pnpm db:migrate; pnpm db:seed
```

4) Run dev

```powershell
pnpm dev
```

Visit http://localhost:3000

## Architecture

- app/api/* route handlers with Zod validation
- Prisma schema with User/Booking/TarotSession
- Stripe checkout and webhook verifying signature
- Auth.js JWT with role-based access in server components

## Security & CSP

See `src/lib/csp.ts` and `next.config.mjs` headers(). Add middleware CSP as needed.

## Deployment Checklist

- Set env vars in Vercel
- Provision Postgres (Neon/Supabase)
- `prisma migrate deploy`
- Add Stripe webhook to `/api/stripe/webhook`
- Configure LiveKit or deploy signaling server and set `NEXT_PUBLIC_SIGNALING_URL`

## Scripts

- dev, build, start, typecheck, lint, test, e2e, db:* and signaling
