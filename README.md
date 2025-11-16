## Essentia GC · Psychologists’ Operations OS

Premium multi-page workspace for psychologists to manage appointments, patients, session notes, and billing while remaining automation-ready.

### Highlights

- **Modern App Router stack** — Next.js 16, TypeScript, Tailwind 3.4 design tokens, Radix UI primitives, lucide-react icons.
- **Data layer ready for Supabase** — server/browser clients, `.env.example`, and typed helpers for Postgres/Auth/Storage integrations.
- **Productized UX** — dashboard with insights, calendar + directory views, structured note editor (react-hook-form + zod), billing console, empty/loading/error states, RTL-safe spacing, and accessible keyboard focus indicators.
- **Automation-first** — documented webhook endpoints (`/api/hooks/[resource]`) designed for n8n `$node` usage with sample payloads.
- **Reusable UI kit** — Button, Card, Input, Textarea, Dialog, Table, PageHeader, Skeleton, EmptyState, Toast provider.

### Project Structure

```
src/
  app/
    (app)/…          // dashboard, appointments, patients + profile, notes, billing
    api/hooks/[resource] // automation webhooks (appointments | patients | billing)
  components/
    appointments, billing, dashboard, layout, navigation, notes, patients, providers, ui
  config/navigation.ts
  lib/
    mock-data.ts    // sensible mock content
    supabase/…      // server + browser clients
    utils.ts        // formatting + class utilities
  types/            // shared entity contracts
```

### Automation Hooks

| Endpoint | Purpose | Sample Event |
| --- | --- | --- |
| `POST /api/hooks/appointments` | ingest Cal.com/Calendly bookings, broadcast via Supabase | `appointment.created` |
| `POST /api/hooks/patients` | sync CRM metadata into Supabase RLS tables | `patient.updated` |
| `POST /api/hooks/billing` | reconcile Stripe/insurance events, trigger reminders | `invoice.paid` |

Send JSON matching the schema described in `src/app/api/hooks/[resource]/route.ts`. `GET` requests return documentation payloads for n8n nodes.

### Getting Started

1. Install dependencies (Radix requires `--legacy-peer-deps` until React 19 support lands):

   ```bash
   npm install --legacy-peer-deps
   ```

2. Copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

3. Run the workspace:

   ```bash
   npm run dev
   ```

4. Visit `http://localhost:3000` for the dashboard. Other pages:
   - `/appointments`
   - `/patients`
   - `/patients/{id}`
   - `/notes`
   - `/billing`

### Design System Notes

- Tailwind tokens map to CSS variables defined in `src/app/globals.css` for light theme + RTL-safe spacing (gap/flex utilities, no directional margins).
- Components leverage Radix primitives (Dialog, Dropdown, ScrollArea, Toast) for accessibility. Icons provided via `lucide-react`.
- Loading skeletons and global error boundary trigger toast notifications for resilience.

### Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — run compiled app
- `npm run lint` — ESLint with Next config
