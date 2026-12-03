# SPEC 01 — Kids screens on English routes

> **Status:** Implemented
> **Depends on:** —
> **Date:** 2026-12-02
> **Objective:** Build the kids list and kid profile screens from the reference mockups on the English routes `/kids` and `/kids/[id]`, reusing the existing shell and design tokens.

## Scope

- UI only: no backend, real data layer, authentication, persistence or forms. Sample data lives in `lib/kids.ts`.
- Screens in scope: "Niños" list (`ninos.dc.html`) and "Perfil del niño" (`perfil-nino.dc.html`).
- UI copy stays in Spanish, matching the mockups; only route paths are in English.
- Out of scope: "Agregar niño", "Editar", "Resumen del día", "Vincular otro padre" and "Avisos" screens. Their links are visual placeholders (`href="#"`).
- Out of scope: search filtering, pagination and server-side data fetching (the search field is presentational).

## Acceptance Criteria

### Routes

- [x] `/kids` renders the kids list.
- [x] `/kids/[id]` renders a kid profile for `id` 1–8.
- [x] Unknown ids render the 404 page through `notFound()`.
- [x] Route paths are in English.

### Components

- [x] `components/kid-card.tsx` exports `KidCard`, a reusable card for the grid.
  - Avatar letter with the kid's color-coded background.
  - Name, age and linked parents count.
  - Optional status badge (`MANÍ`, `VINCULAR`, `LACTOSA`); otherwise a chevron.
  - Links to `/kids/[id]`.
- [x] `components/sidebar.tsx` accepts an `active` section (`feed` | `kids` | `notices` | `account`).
  - Includes the `Niños` link to `/kids`.
  - Marks `/kids` as active (`aria-current="page"`) on kids routes.
- [x] `components/mobile-nav.tsx` forwards `active` to the drawer `Sidebar`.
- [x] `components/icons.tsx` adds `ChevronLeftIcon`, `ChevronRightIcon`, `SearchIcon`, `AlertTriangleIcon` and `PlusThinIcon`.

### Kids list (`/kids`)

- [x] "GESTIÓN" eyebrow and "Niños" title.
- [x] "Agregar niño" button (placeholder link until that screen exists).
- [x] Search input with accessible label ("Buscar niño…").
- [x] "SALA SOLES" section header with the kid count (8 niños) and divider.
- [x] Responsive grid of `KidCard` (1 column on mobile, 2 from `sm`).
- [x] Content constrained to `max-w-[880px]`, matching the mockup.

### Kid profile (`/kids/[id]`)

- [x] "Volver a Niños" link back to `/kids`.
- [x] Avatar, name, age and classroom, plus an "Editar" placeholder button.
- [x] "Alergias y notas" card.
- [x] Info rows: fecha de nacimiento, sala, ingreso.
- [x] "Resumen del día" placeholder button.
- [x] "PADRES VINCULADOS" section with avatar, name, relation, and `ACTIVA`/`PENDIENTE` badge; empty state when there are no parents.
- [x] "Vincular otro padre" placeholder link.
- [x] Content constrained to `max-w-[820px]`, matching the mockup.

### Design compliance

- [x] Layout mirrors `references/pantallas/ninos.dc.html` and `references/pantallas/perfil-nino.dc.html` (spacing, radii, colors, typography).
- [x] Uses the tokens from `app/globals.css` (`canvas`, `surface`, `line`, `ink`, `muted`, `muted-soft`, `label`, `brand`, `brand-soft`, `divider`, `card-divider`, `nav-text`).
- [x] Fredoka (display) and Nunito (sans) via `next/font/google`, exposed as `font-display` / `font-sans`.
- [x] Tailwind v4 utilities only; no new dependencies and no `tailwind.config.*`.

### Next.js 16 constraints

- [x] `params` is typed as `Promise<{ id: string }>` and awaited.
- [x] `generateStaticParams` prerenders the 8 known profiles (`/kids/1` … `/kids/8`); other param values are handled at request time.
- [x] With `cacheComponents: true`, the request-time `params` read stays inside `<Suspense>` with a skeleton fallback; the 8 generated profiles are fully static.
- [x] Unknown ids render the 404 UI. Because the static shell is sent first, the HTTP status stays `200` with `noindex`; this is documented Cache Components behavior.
- [x] `npx tsc --noEmit` passes.
- [x] `npm run build` passes.

## Implementation Notes

### Files

1. `lib/kids.ts` — `Kid` / `KidParent` types, sample data, `getKidById` and `formatParentsCount`.
2. `components/kid-card.tsx` — reusable list card.
3. `app/kids/page.tsx` — list route.
4. `app/kids/[id]/page.tsx` — profile route with `Suspense` boundary and skeleton fallback.
5. `components/sidebar.tsx` — `active` prop and `Niños` nav item.
6. `components/mobile-nav.tsx` — forwards `active`.
7. `components/icons.tsx` — five new icons used by these screens.

### Screen mapping

- `ninos.dc.html` → `/kids`
- `perfil-nino.dc.html` → `/kids/[id]`

### Verification

- `.\node_modules\.bin\tsc.cmd --noEmit` — no errors.
- `npm.cmd run build` — `/` and `/kids` static, `/kids/1`–`/kids/8` prerendered, `/kids/[id]` partial prerender.
- Manual check in `next dev`: `/kids` lists 8 kids and `/kids/1` shows Mateo's profile, parents and badges; no console errors. `/kids/999` shows the 404 UI.
- Production check (`next start`): `/kids`, `/kids/1` and `/kids/5` return 200; `/kids/999` returns the 404 UI with `robots: noindex`.
