<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# bechedao.com-client

Single-package Next.js app (no monorepo, no tests, no CI). `package-lock.json` is the lockfile — use npm.

## Commands

- Dev: `npm run dev` · Build: `npm run build` · Prod: `npm run start`
- Lint: `npm run lint` (flat ESLint, `eslint-config-next` core-web-vitals + typescript)
- Typecheck: `npm run typecheck` (`tsc --noEmit`, strict)
- Format: `npm run format` — Prettier, but only `**/*.{ts,tsx}` (CSS/JSON/MD untouched)
- No test script or runner exists. Verify changes with `npm run lint` + `npm run typecheck` (both pass on current tree); run `npm run build` when touching routes/config/auth.
- Windows/PowerShell on this machine blocks `npm.ps1` (execution policy) — use `npm.cmd run <script>` or `cmd /c "npm run <script>"`.
- Add shadcn components with `npx shadcn@latest add <name>` (see `README.md`); output lands in `components/ui/`.

## Stack quirks

- Next `16.5.1` + React `19.3.1`: follow the warning block above and the local docs in `node_modules/next/dist/docs/` over training-data assumptions.
- Tailwind v4, CSS-first: no `tailwind.config.*`. `@tailwindcss/postcss` (`postcss.config.mjs`); theme/tokens live in `app/globals.css` (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`, `@custom-variant dark`). Dark mode is class-based via `next-themes` (`components/theme-provider.tsx`, toggled with `d` outside inputs); `app/layout.tsx` therefore needs `suppressHydrationWarning`.
- shadcn style `base-nova` on `@base-ui/react` (not Radix), `lucide-react` icons — check `components.json` before assuming APIs. Aliases: `@/*` → repo root (`tsconfig.json`), `@/components`, `@/components/ui`, `@/lib`, `@/hooks`, `@/lib/utils`.
- `cn` is the standalone `cn` package, re-exported by `lib/utils.ts:1` (`export { cn } from "cn"`). Do not assume `clsx`/`tailwind-merge`.
- Prettier (`.prettierrc`): no semicolons, double quotes, 2-space indent, LF, `printWidth` 80, trailing comma `es5`, `prettier-plugin-tailwindcss` sorted against `app/globals.css` for `cn`/`cva` — match this in hand-written code or run `npm run format`.
- `hooks/` is empty (`.gitkeep`) despite the alias; only UI component today is `components/ui/button.tsx`.

## Entry points

- `app/layout.tsx` — root layout (Geist fonts, `ThemeProvider` wraps all children). `app/page.tsx` is still the starter placeholder.
- `next.config.ts` is empty/default; there is no middleware, no `src/` directory — routes live directly under `app/`.

## Auth & env gotchas (read before touching auth)

- Server: `lib/auth.ts` constructs `new MongoClient(process.env.MONGODB_CLIENT_URI)` at module top level and uses `mongodbAdapter` on db `bechedaoDB`; `app/api/auth/[...all]/route.ts` exposes it via `toNextJsHandler(auth)` (GET/POST). Importing `lib/auth` at all executes that construction — env must be set.
- Client bug in `lib/auth-client.ts`: `authClient` is created with `baseURL: process.env.NEXT_PUBLIC_BASE_URL`, but the exported `signIn`/`signUp`/`useSession` come from a second `createAuthClient()` with no arguments — fix/consolidate when working on auth instead of adding a third client.
- Env wiring (verified): `lib/auth.ts` reads `MONGODB_CLIENT_URI`, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, and passes `BETTER_AUTH_BASE_URL` explicitly as `baseURL` — better-auth only auto-reads `BETTER_AUTH_URL`, which is not in `.env`. `lib/auth-client.ts` is a single same-origin client (no `baseURL`). `NEXT_PUBLIC_API_BASE_URL` and the Stripe keys are still unreferenced by any code.
- Better Auth `role` lives in `user.additionalFields` (`lib/auth.ts`), default `buyer`. The client needs `inferAdditionalFields<typeof auth>()` (`lib/auth-client.ts`) or `signUp.email({ role })` and `session.user.role` will not typecheck. Public signup offers `buyer`/`seller` only; `admin` is assigned manually in the DB.
- Auth routes: `app/(auth)/sign-in`, `app/(auth)/sign-up`, plus `app/api/auth/[...all]`. Site chrome is `app/components/header.tsx` (3 zones: logo · nav · actions) and `app/components/profile.tsx` (session-aware account control), both mounted in `app/layout.tsx`. Header nav targets (`/shop`, `/collection`, `/blogs`, `/pages`, `/deals`) have no pages yet.
- `.env*` is gitignored — never commit secret values; only variable names belong in docs.


<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
