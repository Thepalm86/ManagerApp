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
Add semantic tokens in `src/app/globals.css` under `:root` and `[data-theme="dark"]`. Do not hardcode brand hex in components.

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

  /* Brand */
  --brand: 80 100 255;
  --brand-foreground: 255 255 255;

  /* States */
  --success: 16 185 129;
  --warning: 245 158 11;
  --danger: 239 68 68;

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
}

[data-theme="dark"] {
  --bg-page: 10 12 20;
  --bg-surface: 17 19 28;
  --bg-elev-1: 17 19 28 / 0.55;
  --bg-elev-2: 17 19 28 / 0.4;

  --text-primary: 232 234 240;
  --text-muted: 156 163 175;

  --brand: 129 148 255; /* keep a cooler hue in dark mode */
  --brand-foreground: 15 23 42;

  --shadow-soft: 0 8px 28px rgba(0, 0, 0, 0.45);
  --shadow-glass: 0 10px 30px rgba(0, 0, 0, 0.55);
}

/* Utility hooks (map to Tailwind via theme extension) */
.shadow-soft { box-shadow: var(--shadow-soft); }
.shadow-glass { box-shadow: var(--shadow-glass); }
```


## 2) Tailwind configuration extensions
Adjust `tailwind.config.ts` to expose tokens as utilities (do not hardcode literal rgba in components). Add extended colors, radii, shadows, and backdrops.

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
      },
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
        "rounded-lg border border-white/10 bg-[color:rgb(var(--bg-surface))] shadow-soft",
        "dark:border-white/5",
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
        "rounded-lg border border-white/20 bg-[color:rgb(var(--bg-elev-2))] backdrop-blur-lg shadow-glass",
        "dark:border-white/10",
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
  subtle: "bg-neutral-100 text-text-primary hover:bg-neutral-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
  ghost: "text-text-muted hover:bg-neutral-100/70 dark:hover:bg-white/5",
  glass: "bg-[color:rgb(var(--bg-elev-2))] backdrop-blur-md text-text-primary border border-white/20 shadow-glass hover:bg-white/30 dark:border-white/10",
};
```

### Status chip
Unified status semantics for invoices, appointments, etc.
```tsx
function StatusChip({ tone = "success", children }: { tone?: "success" | "warning" | "danger" | "info"; children: React.ReactNode }) {
  const map: Record<string, string> = {
    success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/20",
    danger: "bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500/20",
    info: "bg-brand/10 text-[color:rgb(var(--brand))] ring-1 ring-[color:rgb(var(--brand))]/20",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs", map[tone])}>{children}</span>;
}
```


## 5) Density toggle
Provide a global density preference persisted to local storage (and optionally user profile). Affect paddings for `Table`, `List`, `Card`, `Form`. Implement via data attribute on `html` or `body`.

```tsx
// On toggle:
document.documentElement.dataset.density = nextDensity; // 'comfortable' | 'compact'

/* globals.css */
[data-density="compact"] .density-px { padding-left: 0.5rem; padding-right: 0.5rem; }
[data-density="compact"] .density-py { padding-top: 0.25rem; padding-bottom: 0.25rem; }
```

Apply classes like `density-px density-py` on table rows, cells, list items.


## 6) Navigation and command palette
- Enhance active state: color + 1px underline offset (`after:` border) for precision.
- Add command palette (e.g., `cmdk` or custom) with actions: New Patient/Invoice/Note, Navigate to routes, Quick filters.
- Hover tooltips with hotkey hints; ensure `aria-keyshortcuts` usage.


## 7) Tables and data views
- Column chooser, resizing, pinning, and saved views. Persist per user.
- Sticky filter bar with glass surface: `bg-[color:rgb(var(--bg-elev-1))] backdrop-blur-md border-b`.
- Row hover actions with `ghost` buttons; in compact density show always-visible icons.
- Virtualize long tables; ensure skeleton rows match density.


## 8) Calendar premium look
- Day/Week/Month/Agenda views with smooth transitions.
- Event card: glass “pill” with crisp borders; colored accent stripe for type (telehealth vs in-studio).
- Drag to reschedule with snap; ghost outline while dragging.
- Timezone badge and “Now” line with subtle glow.


## 9) Notes experience
- Structured templates (configurable schemas), snippets, and AI-ready fields.
- Autosave with version history and diff; export to PDF with branded print styles.
- Minimal chrome editor toolbar with `subtle` buttons; status chip for “Draft/Signed.”


## 10) Billing polish
- Status chips (Draft, Sent, Viewed, Paid, Overdue) with consistent colors.
- Inline line item editing with glass toolbar; bulk actions on selection.
- Payment link preview surface (glass card) with QR and copy button.


## 11) Motion
- Subtle fade/scale on page enter; crossfade for tabs; honor `prefers-reduced-motion`.
- Button press: 2–3px translate-y with spring; success check micro animation.
- Avoid animating blur/radius frequently; animate opacity/transform primarily.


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
1. Add tokens in `globals.css` and Tailwind extensions (no UI change yet).
2. Update `AppShell` header to glass surface with backdrop blur and new shadows.
3. Refactor `Card` and Button variants to token-based backgrounds and shadows; add `GlassCard` and `subtle`/`glass` buttons.
4. Implement density system (data attribute + utility classes) and wire to a user preference toggle.
5. Enhance main nav active/hover states; introduce command palette with create/navigate actions.
6. Convert page headers to consistent layout (title, description, primary actions; sticky filter bar with glass surface where applicable).
7. Upgrade tables: chooser, pinning, saved views, sticky glass filter, skeletons; add virtualization where list size >= 200 rows.
8. Calendar styling and interactions: glass event cards, drag/resnap, agenda view for small screens.
9. Notes polish: templates, autosave, version history, editor chrome using `subtle` buttons and chips.
10. Billing polish: status chips, inline edit, glass toolbar, payment link preview.
11. Dark mode QA across all routes; adjust tokens where contrast fails.
12. A11y pass: focus ring visibility on glass, keyboard reachability, ARIA.
13. Performance pass: profile backdrops, shadows, and bundle split; ensure no CLS.
14. Visual regression tests for header, nav, tables, and calendar.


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


