## Premium UI/UX Plan — Glassmorphism, Structure, and Polish

Audience: Codex (implementation partner)
Goal: Upgrade the app to a premium, modern aesthetic with glassmorphism, cohesive tokens, dark mode, performance-minded polish, and robust accessibility — without sacrificing clarity or speed.


### Outcomes
- Glassmorphism across header, nav, and key surfaces with consistent elevation.
- Semantic design tokens (CSS variables) for color, radius, shadow, and blur.
- Unified components (Card, Button, Table, Tabs, Chips) aligned to tokens.
- Density toggle (Comfortable/Compact) for data-heavy views.
- Global command palette and refined active/hover states.
- Dark mode parity and WCAG AA contrast.
- Smooth micro‑interactions and zero layout shift.


### Principles
- Legibility first: frosted surfaces must preserve contrast and avoid “milky” text.
- Minimal elevation layers (≤2 per view); blur supports content, not vice versa.
- Performance-aware: backdrops and shadows used selectively; virtualize large lists.
- Accessibility is non-negotiable: visible focus, keyboard navigation, ARIA roles.


## 1) Design Tokens (CSS variables)
Add semantic tokens in `src/app/globals.css` under `:root` and `[data-theme="dark"]`. Cover surfaces, text, brand, neutrals, borders, focus rings, and semantic ramps so no component needs literal hex values.

```css
:root {
  /* Surfaces */
  --bg-page: 255 255 255;
  --bg-surface: 255 255 255;
  --bg-elev-1: 255 255 255 / 0.7; /* glass base */
  --bg-elev-2: 255 255 255 / 0.5; /* deeper glass */

  /* Text */
  --text-primary: 17 24 39;
  --text-muted: 107 114 128;
  --text-inverted: 255 255 255;

  /* Brand */
  --brand: 80 100 255;
  --brand-foreground: 255 255 255;

  /* Neutrals & borders */
  --neutral-50: 249 250 251;
  --neutral-100: 243 244 246;
  --neutral-200: 229 231 235;
  --border-subtle: 15 23 42 / 0.06;
  --border-strong: 15 23 42 / 0.14;
  --border-glass: 255 255 255 / 0.35;

  /* States */
  --success: 16 185 129;
  --warning: 245 158 11;
  --danger: 239 68 68;
  --info: 79 70 229;

  /* Elevation & radii */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;

  /* Backdrop & shadow tokens */
  --blur-sm: 8px;
  --blur-md: 14px;
  --blur-lg: 22px;
  --shadow-soft: 0 8px 24px rgba(15, 23, 42, 0.08);
  --shadow-glass: 0 8px 24px rgba(15, 23, 42, 0.12);

  /* Focus */
  --focus-ring: 80 100 255 / 0.4;
}

[data-theme="dark"] {
  --bg-page: 10 12 20;
  --bg-surface: 17 19 28;
  --bg-elev-1: 17 19 28 / 0.55;
  --bg-elev-2: 17 19 28 / 0.4;

  --text-primary: 232 234 240;
  --text-muted: 156 163 175;
  --text-inverted: 15 23 42;

  --brand: 129 148 255; /* keep a cooler hue in dark mode */
  --brand-foreground: 15 23 42;

  --neutral-50: 30 32 42;
  --neutral-100: 39 42 58;
  --neutral-200: 59 64 84;
  --border-subtle: 255 255 255 / 0.08;
  --border-strong: 255 255 255 / 0.16;
  --border-glass: 255 255 255 / 0.25;

  --shadow-soft: 0 8px 28px rgba(0, 0, 0, 0.45);
  --shadow-glass: 0 10px 30px rgba(0, 0, 0, 0.55);

  --focus-ring: 129 148 255 / 0.45;
}

/* Utility hooks (map to Tailwind via theme extension) */
.shadow-soft { box-shadow: var(--shadow-soft); }
.shadow-glass { box-shadow: var(--shadow-glass); }

/* Typography scale hooks (example) */
:root {
  --font-xs: 0.75rem;
  --font-sm: 0.875rem;
  --font-md: 1rem;
  --font-lg: 1.25rem;
}
```


## 2) Tailwind configuration extensions
Adjust `tailwind.config.ts` to expose tokens as utilities (do not hardcode literal rgba in components). Extend colors, borderColor, ringColor, radii, shadows, backdrop blur, gradients, and animation timing so tokens propagate everywhere (focus rings, chips, skeletons, etc.).

```ts
// tailwind.config.ts (extend only)
theme: {
  extend: {
    colors: {
      page: 'rgb(var(--bg-page))',
      surface: 'rgb(var(--bg-surface))',
      brand: 'rgb(var(--brand))',
      'brand-foreground': 'rgb(var(--brand-foreground))',
      text: {
        primary: 'rgb(var(--text-primary))',
        muted: 'rgb(var(--text-muted))',
        inverted: 'rgb(var(--text-inverted))',
      },
      neutral: {
        50: 'rgb(var(--neutral-50))',
        100: 'rgb(var(--neutral-100))',
        200: 'rgb(var(--neutral-200))',
      },
      success: 'rgb(var(--success))',
      warning: 'rgb(var(--warning))',
      danger: 'rgb(var(--danger))',
      info: 'rgb(var(--info))',
    },
    borderColor: {
      subtle: 'rgb(var(--border-subtle))',
      strong: 'rgb(var(--border-strong))',
      glass: 'rgb(var(--border-glass))',
    },
    ringColor: {
      brand: 'rgb(var(--focus-ring))',
    },
    borderRadius: {
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
    },
    boxShadow: {
      soft: 'var(--shadow-soft)',
      glass: 'var(--shadow-glass)',
    },
    backdropBlur: {
      sm: 'var(--blur-sm)',
      md: 'var(--blur-md)',
      lg: 'var(--blur-lg)',
    },
    backgroundImage: {
      'page-gradient': 'radial-gradient(circle at top, rgba(var(--brand),0.08), transparent 60%)',
    },
    animation: {
      'fade-scale': 'fade-scale 220ms ease-out',
    },
    keyframes: {
      'fade-scale': {
        '0%': { opacity: 0, transform: 'scale(0.98)' },
        '100%': { opacity: 1, transform: 'scale(1)' },
      },
    },
  },
}
```


## 3) App shell glassmorphism
Refine the header and background to a premium glass surface with subtle gradient lighting. Keep only one glass elevation in header; inner cards should use solid surface or lighter glass if necessary.

Implementation guidance:
- Page background: very soft radial/linear gradient on `--bg-page`; avoid high contrast tints.
- Header: `bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md border border-border/60 shadow-glass`.
- Main cards: prefer solid `surface` background for legibility, with optional 2–4px inner border (`border-white/10` in dark, `border-black/5` in light) to simulate depth.

Example (non-breaking refactor for `AppShell` header container):

```tsx
<header className="rounded-3xl border border-border/60 bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md px-4 py-4 shadow-glass lg:px-6">
  {/* header content */}
</header>
```


## 4) Core components to align
Implement or adjust variants to consume tokens consistently.

### Card
```tsx
export function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[color:rgb(var(--border-subtle))] bg-[color:rgb(var(--bg-surface))] shadow-soft",
        "dark:border-[color:rgb(var(--border-strong))]",
        className
      )}
      {...props}
    />
  );
}
```

Glass variant for highlight panels (limited use):
```tsx
export function GlassCard({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[color:rgb(var(--border-glass))] bg-[color:rgb(var(--bg-elev-2))] backdrop-blur-lg shadow-glass",
        className
      )}
      {...props}
    />
  );
}
```

### Button
Add `subtle` and `glass` variants; ensure consistent icon sizing and spacing.
```tsx
const base = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

export const buttonVariants = {
  primary: "bg-brand text-brand-foreground shadow-soft hover:opacity-95",
  subtle: "bg-[color:rgb(var(--neutral-100))] text-text-primary hover:bg-[color:rgb(var(--neutral-200))]",
  ghost: "text-text-muted hover:bg-[color:rgb(var(--neutral-50))]/80 dark:hover:bg-[color:rgb(var(--neutral-50))]/20",
  glass: "bg-[color:rgb(var(--bg-elev-2))] backdrop-blur-md text-text-primary border border-[color:rgb(var(--border-glass))] shadow-glass hover:bg-[color:rgb(var(--bg-elev-2))]/80",
};
```

### Status chip
Unified status semantics for invoices, appointments, etc.
```tsx
function StatusChip({ tone = "success", children }: { tone?: "success" | "warning" | "danger" | "info"; children: React.ReactNode }) {
  const map: Record<string, string> = {
    success: "bg-[color:rgb(var(--success))]/10 text-[color:rgb(var(--success))] ring-1 ring-[color:rgb(var(--success))]/20",
    warning: "bg-[color:rgb(var(--warning))]/12 text-[color:rgb(var(--warning))] ring-1 ring-[color:rgb(var(--warning))]/20",
    danger: "bg-[color:rgb(var(--danger))]/12 text-[color:rgb(var(--danger))] ring-1 ring-[color:rgb(var(--danger))]/25",
    info: "bg-[color:rgb(var(--info))]/12 text-[color:rgb(var(--info))] ring-1 ring-[color:rgb(var(--info))]/20",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs", map[tone])}>{children}</span>;
}
```


## 5) Density toggle
Provide a global density preference persisted to local storage (and optionally user profile). Affect paddings for `Table`, `List`, `Card`, `Form`. Implement via data attribute on `html` or `body` and swap spacing tokens through CSS variables (avoid sprinkling utility classes on each row).

```tsx
// On toggle:
document.documentElement.dataset.density = nextDensity; // 'comfortable' | 'compact'

/* globals.css */
:root {
  --density-px: 1rem;
  --density-py: 0.75rem;
}

[data-density="compact"] {
  --density-px: 0.5rem;
  --density-py: 0.35rem;
}

.density-stack {
  padding-inline: var(--density-px);
  padding-block: var(--density-py);
}
```

Apply a single `density-stack` helper (or Tailwind plugin variant) on table rows, list items, and card bodies. Persist density + theme with `next-themes` or equivalent so Supabase layouts match user preferences across sessions.


## 6) Navigation and command palette
- Enhance active state: color + 1px underline offset (`after:` border) for precision.
- Add a command palette built on `cmdk` (or `kbar`) so we get fuzzy search, keyboard navigation, and virtualization for free. Actions should pull from Supabase (recent patients, invoices) plus static routes.
- Palette + nav shortcuts need an action registry (JSON contract containing id, label, icon, execute handler). Persist frequently used actions so we can surface “last used” chips.
- Hover tooltips with hotkey hints; use `aria-keyshortcuts` and announce palette open/close to SR users.


## 7) Tables and data views
- Base implementation on TanStack Table + TanStack Virtual to cover column chooser, resizing, pinning, and large data sets without reinventing virtualization.
- Saved views persist per user in Supabase (table: `table_views` keyed by route + user id). Include filters, sorting, density, and column order.
- Sticky filter bar with glass surface: `bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md border-b`.
- Row hover actions with `ghost` buttons; in compact density show always-visible icons.
- Skeleton and empty states must respect density tokens so UI never jumps when switching view presets.


## 8) Calendar premium look
- Build on FullCalendar (React) or `@internationalized/date` + custom grid (if we want App Router streaming). Whichever we choose must support Day/Week/Month/Agenda, recurring events, and resource colors.
- Event card: glass “pill” with crisp borders; colored accent stripe for type (telehealth vs in-studio).
- Drag to reschedule with snap; ghost outline while dragging. Use `@dnd-kit/core` or the calendar’s native drag hooks; update Supabase via optimistic mutation with rollback on failure.
- Timezone badge and “Now” line with subtle glow. Sync timezone from user profile to avoid inconsistent displays.


## 9) Notes experience
- Structured templates (configurable schemas), snippets, and AI-ready fields. Store template metadata in Supabase (`note_templates` table) and expose via server actions.
- Autosave with version history and diff; export to PDF with branded print styles. Version history can live in `session_notes_versions` referencing the parent note id; diff UI should show field-level changes.
- Minimal chrome editor toolbar with `subtle` buttons; status chip for “Draft/Signed.” Use a shared rich-text component so billing + notes share keyboard shortcuts.


## 10) Billing polish
- Status chips (Draft, Sent, Viewed, Paid, Overdue) with consistent colors (reuse `StatusChip`).
- Inline line item editing with glass toolbar; bulk actions on selection. Use a local state store (`zustand`) to batch edits before syncing Supabase to avoid thrashing network requests.
- Payment link preview surface (glass card) with QR and copy button sourced from Supabase functions / Stripe metadata.


## 11) Motion
- Use `framer-motion` primitives for page/section transitions (staggered fade/scale) and fall back gracefully when `prefers-reduced-motion` is set.
- Button press: 2–3px translate-y with spring; success check micro animation.
- Avoid animating blur/radius frequently; animate opacity/transform primarily and keep timeline ≤ 250ms for responsiveness.


## 12) Accessibility
- Landmarks: `header`, `nav[aria-label="Primary"]`, `nav[aria-label="Secondary"]`, `main`.
- Focus: 2px ring using brand with 3:1 contrast; ensure visible inside glass regions.
- Keyboard: calendar navigation, table sort/resize, command palette search focus.
- Contrast: verify text on glass meets WCAG AA; fallback to solid `surface` background if content fails.


## 13) Performance
- Prune unnecessary backdrop blur on large containers; prefer `elev-1` only in header/filter bars.
- Virtualize tables/lists; route-based code splitting; prefetch near routes.
- Font loading: `swap`, subset, and `size-adjust`; prevent CLS in header/nav.
- Memoize heavy grids; avoid nested box shadows.


## 14) Dark mode
- Token-driven; validate brand hue on dark backgrounds.
- Adjust shadow colors to avoid “chalky” glow; increase border translucency.
- Verify glass readability and reduce blur intensity if halos appear.


## 15) Deliverables & Sequencing (for Codex)
1. Introduce the full token set in `globals.css` and wire Tailwind extensions (colors, borders, rings, animations) without UI changes.
2. Install/implement `next-themes` (theme + density persistence) and verify CSS variable swapping works server + client.
3. Update `AppShell` header + background plus main navigation active state to the new glass aesthetic; ensure legible focus rings.
4. Refactor Card, Button, Chips, and supporting primitives to consume tokens (including GlassCard + new button variants).
5. Implement the command palette using `cmdk` with a shared action registry and Supabase-backed recents.
6. Standardize page headers and sticky filter bars to tokenized layouts with density-aware spacing.
7. Modernize tables using TanStack Table + TanStack Virtual, saved views stored in Supabase, and skeleton/empty states honoring density.
8. Upgrade the calendar experience with the chosen calendar + drag-and-drop library, optimistic reschedule, and glass styling.
9. Enhance the notes experience (templates, autosave/version history, editor chrome) tied to Supabase tables.
10. Polish billing (status chips, inline editing using a local store, payment link preview glass card).
11. Layer in motion/micro-interactions with framer-motion, ensuring reduced-motion fallbacks.
12. Dark mode QA across all routes; tweak tokens where contrast fails.
13. Accessibility pass: focus ring visibility on glass, keyboard reachability, ARIA roles/labels.
14. Performance + regression tests: profile blur/shadow usage, Lighthouse targets, add visual regression snapshots for header/nav/tables/calendar.


## 16) Example: applying glass to header and filters
Use sparingly for legibility; prefer solid surfaces for dense text.

```tsx
// Header (in AppShell)
<header className="rounded-3xl border border-border/60 bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md px-4 py-4 shadow-glass lg:px-6">
  {/* ... */}
</header>

// Sticky filter bar (pages with heavy data)
<div className="sticky top-2 z-20 rounded-2xl border border-white/10 bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md px-3 py-2 shadow-soft">
  {/* filters, quick chips */}
</div>
```


## 17) Non-goals
- No emoji usage; rely on elegant icons and typographic hierarchy.
- Avoid “frosted everywhere” anti-pattern; glass is a highlight, not a base.
- Avoid excessive motion or deep shadow stacks; keep it subtle and fast.


## 18) Review gates
- Visual QA in 5 breakpoints (320, 375, 768, 1024, 1440).
- Theme QA (light/dark), density QA, keyboard navigation, and screen reader checks.
- Performance thresholds: no obvious jank at 60fps interactions; Lighthouse ≥ 90 UI-related categories.
