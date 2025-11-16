# Repository Guidelines

## Project Structure & Module Organization
Essentia GC runs on the Next.js 16 App Router, so page logic lives in `src/app`, and each route folder co-locates loading/error states and API hook handlers. Shared UI sits under `src/components`, split by domain (appointments, billing, etc.) alongside the reusable `ui/` kit for primitives like `button.tsx` and `table.tsx`. Global settings live in `src/config` (navigation metadata), helpers in `src/lib` (`supabase/` clients, mock data, utils), and TypeScript contracts in `src/types`. Static assets sit in `public/`, while Supabase migrations and SQL live under `supabase/`.

## Build, Test, and Development Commands
- `npm install --legacy-peer-deps` — install dependencies and keep Radix compatible with React 18.
- `npm run dev` — launch the Next.js dev server at http://localhost:3000.
- `npm run build` — compile the production bundle; run before deploying or testing CI.
- `npm run start` — serve the output of `next build` for smoke tests.
- `npm run lint` — execute ESLint with the Next.js shareable config; treat failures as blockers.

## Coding Style & Naming Conventions
Write TypeScript with React function components and server actions. Follow the existing kebab-case file names inside `src/components/ui` and PascalCase component exports (`export function PageHeader`). Keep imports relative to `/src`. Tailwind utility tokens reference CSS variables defined in `src/app/globals.css`; prefer semantic class helpers from `lib/utils`. Run `npm run lint` before commits and keep editors on 2-space indentation with eslint/tsc diagnostics.

## Testing Guidelines
There is no automated test harness yet, so pair feature work with targeted manual verification: exercise dashboard KPIs, CRUD flows, Supabase-triggering hooks (`/api/hooks/*`), and RTL layouts. When adding tests, favor React Testing Library for components and smoke-test server routes via Next.js route handlers. Document edge cases in PR descriptions until coverage lands.

## Commit & Pull Request Guidelines
Match the existing Conventional Commit style (`feat:`, `fix:`, `chore:`) and keep subjects under 72 characters. Each PR should reference any related issue, explain scope, checklist the routes touched, and include screenshots/GIFs for UI-facing changes plus sample payloads for hook updates. Ensure lint passes locally and attach deployment notes if Supabase schema or environment variables change.

## Security & Configuration Tips
Copy `.env.example` to `.env.local`, populate the Supabase URL and anon key, and never commit secrets. Limit local testing data to mock fixtures in `src/lib/mock-data.ts`. Review `supabase/migrations` before pushing to avoid destructive SQL, and rotate service keys if you run the webhook endpoints against external automation tools.
