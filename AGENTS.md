<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## App wiring

- Single package, App Router at root `app/` (no `src/`, no `pages/`, no test framework). `app/page.tsx` is still the create-next-app placeholder; `app/layout.tsx` uses generated `LayoutProps<"/">` and Geist via `next/font/google`. `@/*` maps to repo root (`tsconfig.json`, strict + `noEmit`).
- Tailwind v4 has no `tailwind.config.*` or `postcss.config.*`: it is compiled by `@tailwindcss/turbopack` via `turbopack.rules["*.css"]` in `next.config.ts`, with `@import "tailwindcss"` in `app/globals.css`. Keep that loader rule when editing config.
- `cacheComponents: true` + `partialPrefetching: true` are enabled: data reads are dynamic by default and need `<Suspense>` or `use cache`; avoid `runtime` segment exports. Version-matched docs: `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/cacheComponents.md`.

## Commands

- `npm run dev`, `npm run build`, `npm start`, `npm run lint`. There is no test or typecheck script: use `npx tsc --noEmit` for types. No CI or pre-commit config in this repo.

## Project-specific sources

- UI designs are `references/pantallas/*.dc.html` (Spanish mockups) and `references/screenshots/*.png`. `references/pantallas/support.js` is a generated runtime for those mockups — do not hand-edit it.
- The spec workflow is installed in hidden `.agents/skills/spec/` and `.agents/skills/spec-impl/` (versions pinned in `skills-lock.json`). For larger features, follow those skills: specs go in `specs/NN-slug.md` with `specs/.spec-config.yml` (`AutoCreateBranch: true`, `AutoCommitSteps: false` by default).
- `experimental.agentFeedback: true` makes `next dev` write/update a managed feedback block in this file. Leave marker-delimited blocks untouched; edit only content outside them.

## SKILLS

- /spec : habilitada para crear especificaciones
- /spec-imp : habilitada para hacer las implementaciones de los specs

## MCP

- Playwigth
- Context7

## Reglas de codigo
- Usar codigo limpio, nombre, funciones, variables, parametros en ingles, no usar abreviaturas sin contexto del flujo