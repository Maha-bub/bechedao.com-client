<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# bechedao.com-client

Single-package Next.js app (no monorepo, no tests, no CI, no pre-commit hooks). `package-lock.json` is the lockfile — use npm.

## Commands

- Dev: `npm run dev` · Build: `npm run build` · Prod: `npm run start`
- Lint: `npm run lint` (flat ESLint, `eslint-config-next` core-web-vitals + typescript; warnings don't fail — expect 0 errors)
- Typecheck: `npm run typecheck` (`tsc --noEmit`, strict)
- Format: `npm run format` — Prettier, but only `**/*.{ts,tsx}` (CSS/JSON/MD untouched)
- No test script or runner exists. Verify changes with `npm run lint` + `npm run typecheck`; run `npm run build` when touching routes/config/auth.
- Windows/PowerShell on this machine blocks `npm.ps1` (execution policy) — use `npm.cmd run <script>` or `cmd /c "npm run <script>"`.
- Add shadcn components with `npx shadcn@latest add <name>` (see `README.md`); output lands in `components/ui/`.

## Stack quirks

- Next `16.5.1` + React `19.3.1`: follow the warning block above and the local docs in `node_modules/next/dist/docs/` over training-data assumptions.
- Tailwind v4, CSS-first: no `tailwind.config.*`. `@tailwindcss/postcss` (`postcss.config.mjs`); theme/tokens live in `app/globals.css` (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`, `@custom-variant dark`). Dark mode is class-based via `next-themes` (`components/theme-provider.tsx`, toggled with `d` outside inputs).
- shadcn style `base-nova` on `@base-ui/react` (not Radix), `lucide-react` icons — check `components.json` before assuming APIs. Aliases: `@/*` → repo root (`tsconfig.json`), plus `@/components`, `@/components/ui`, `@/lib`, `@/hooks`.
- `cn` is the standalone `cn` package, re-exported by `lib/utils.ts:1` (`export { cn } from "cn"`). Do not assume `clsx`/`tailwind-merge`.
- Prettier (`.prettierrc`): no semicolons, double quotes, 2-space indent, LF, `printWidth` 80, trailing comma `es5`, `prettier-plugin-tailwindcss` sorted against `app/globals.css` for `cn`/`cva` — match this in hand-written code or run `npm run format`.
- `components/ui/` already has ~15 shadcn components (button, card, sidebar, toast, dropdown-menu, radio-group, sheet, …) — check there before hand-rolling UI. `hooks/` contains only `use-mobile.ts` (used by the dashboard sidebar).

## Routes & structure

- `app/layout.tsx` — root layout: Geist fonts, `ThemeProvider` wrapping `Header` + `Toaster` + children. `app/page.tsx` renders `HeroBanner` (not a starter placeholder). Other site chrome lives in `app/components/` (header, logo, profile, google-icon, terms-note, hero-banner).
- Header (`app/components/header.tsx`): 3 zones logo · nav · actions; `Profile` is mounted in its actions zone (session-aware account control). The header publishes its live height as the `--site-header-h` CSS variable, which the dashboard's sticky bars position against (`top-[var(--site-header-h,3.75rem)]`) — the header is **not** hidden on `/dashboard` despite the comment in `app/dashboard/layout.tsx`.
- Header nav targets `/shop`, `/collection`, `/blogs`, `/pages`, `/deals` have no pages yet (404); `/` and `/dashboard` exist.
- No middleware, no `src/` directory — routes live directly under `app/`. `next.config.ts` is empty/default.

## Dashboard (role-based)

- `lib/dashboard.ts` is the single source of truth: `Role`, `normalizeRole()`, `DASHBOARD_SECTIONS` (per-role slugs/icons/descriptions), `OVERVIEW_STATS` (placeholder data), `ROLE_LABEL`. Add or rename sections there — every page consumes them.
- Routing: `/dashboard` (`app/dashboard/page.tsx`) checks the session and redirects to `/dashboard/{user|seller|admin}`; each role page (and `app/dashboard/profile/page.tsx`) does its own session check + role guard, then renders `app/components/dashboard/role-dashboard.tsx`. `app/dashboard/layout.tsx` is the shell (server session check → `/sign-in`, `AppSidebar`, sticky top bar).
- `app/dashboard/[section]/page.tsx` handles every other section slug, validated against the signed-in user's role (unknown slug → redirect to the role overview). All sections are currently "Nothing here yet" placeholder cards.
- `app/dashboard/lauout.tsx` is a stray typo'd file — not a Next route file, dead code, safe to delete (don't confuse it with `layout.tsx`).
- Dashboard data is all placeholder — no API routes exist beyond auth (`app/api/auth/[...all]`).

## Auth & env gotchas (read before touching auth)

- Server: `lib/auth.ts` constructs `new MongoClient(process.env.MONGODB_CLIENT_URI)` at module top level and uses `mongodbAdapter` on db `bechedaoDB`; `app/api/auth/[...all]/route.ts` exposes it via `toNextJsHandler(auth)` (GET/POST). Importing `lib/auth` at all executes that construction — env must be set.
- Client: `lib/auth-client.ts` is a **single** `createAuthClient()` (same-origin, no `baseURL`) with `inferAdditionalFields<typeof auth>()`. Keep it that way — a second client or a hardcoded `baseURL` was a real bug here before. The `inferAdditionalFields` plugin is required or `signUp.email({ role })` and `session.user.role` will not typecheck.
- Env wiring (verified): `lib/auth.ts` reads `MONGODB_CLIENT_URI`, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, and passes `BETTER_AUTH_BASE_URL` explicitly as `baseURL` — better-auth only auto-reads `BETTER_AUTH_URL`, which is not in `.env`. `BETTER_AUTH_SECRET` is auto-read by better-auth. `NEXT_PUBLIC_API_BASE_URL` and the Stripe keys are present in `.env` but unreferenced by any code.
- Better Auth `role` lives in `user.additionalFields` (`lib/auth.ts`), default `user`. Public signup offers `user`/`seller` only (server-enforced in `sign-up-form.tsx`); `admin` is assigned manually in the DB.
- Auth routes: `app/(auth)/sign-in`, `app/(auth)/sign-up`, plus `app/api/auth/[...all]`.
- `.env*` is gitignored — never commit secret values; only variable names belong in docs.


<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
