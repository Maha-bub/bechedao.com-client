# Bechedao.com Client

Bechedao.com is a marketplace for buying and selling pre-owned goods. This repository contains the web client: a responsive Next.js application with public marketplace pages, account authentication, and separate dashboards for buyers, sellers, and administrators.

The client uses Better Auth with MongoDB for accounts and sessions. Marketplace data and most marketplace operations are provided by a separate REST API, configured with `NEXT_PUBLIC_API_BASE_URL`.

## Features

- Browse listings, categories, and listing details.
- Search and filter marketplace listings through the browse interface.
- Sign up and sign in with email and password; optional Google sign-in.
- Role-aware dashboards for users, sellers, and administrators.
- User tools for orders, wishlist, reviews, profile, and seller applications.
- Seller tools for listings, sales, purchases, and profile management.
- Admin tools for users, listings, orders, transactions, seller applications, categories, and reviews.
- Checkout and payment result pages.
- Listing image uploads through the app's authenticated image route and ImgBB.
- Floating shopping assistant, responsive layouts, and class-based dark mode.

Some features require the companion marketplace API to be running and configured. The API owns marketplace data and operations; the Next.js app owns the UI and authentication.

## Technology

- **Next.js 16** App Router and **React 19**
- **TypeScript**
- **Tailwind CSS 4** with shadcn components using the Base UI primitives
- **Better Auth** with the MongoDB adapter and JWT plugin
- **MongoDB** for authentication data
- **Lucide React** icons and **next-themes** for theme support
- **ESLint** and **Prettier** for code quality and formatting

## Requirements

- Node.js 20 or newer
- npm
- A MongoDB instance (local or hosted)
- The companion marketplace REST API for browsing and marketplace actions

On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

## Local setup

1. Install dependencies from the repository root:

   ```powershell
   npm.cmd install
   ```

2. Create a `.env` file beside `package.json`. Environment files are gitignored; never commit secret values.

   ```dotenv
   # Better Auth
   BETTER_AUTH_SECRET=replace-with-a-long-random-secret
   BETTER_AUTH_BASE_URL=http://localhost:3000
   MONGODB_CLIENT_URI=mongodb://localhost:27017/bechedaoDB

   # Optional Google sign-in
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   # Companion marketplace REST API base URL
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1

   # Optional: listing image uploads
   IMGBB_API_KEY=
   ```

   Set `NEXT_PUBLIC_API_BASE_URL` to the base URL and API prefix used by your marketplace server. Start that server separately and use its own setup instructions. Google sign-in and image uploads require their respective provider credentials.

3. Run the development server:

   ```powershell
   npm.cmd run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available commands

| Command | Description |
| --- | --- |
| `npm.cmd run dev` | Start the local development server. |
| `npm.cmd run build` | Create a production build. |
| `npm.cmd run start` | Serve the production build. |
| `npm.cmd run lint` | Run ESLint. |
| `npm.cmd run typecheck` | Run TypeScript without emitting files. |
| `npm.cmd run format` | Format TypeScript and TSX files with Prettier. |

There is no test script configured in this repository.

## Project structure

```text
app/
  (auth)/             Sign-in and sign-up pages
  api/                Auth handler and image upload route
  dashboard/          User, seller, and admin dashboard routes
  components/         Shared site and dashboard UI
  browse/             Listing discovery
  categories/         Category pages
  listings/           Listing details
  checkout/           Checkout flow
components/
  ui/                 Shared shadcn UI components
lib/
  api/                Server-side marketplace API helpers
  auth.ts             Better Auth server configuration
  auth-client.ts      Browser auth client
  dashboard.ts        Dashboard roles and navigation definitions
  types.ts            Shared application types
```

## Authentication and roles

The application supports `user`, `seller`, and `admin` roles. Public registration allows user and seller accounts; new seller accounts begin pending and need administrator approval before seller tools and listing uploads are available. Admin access is assigned outside public sign-up.

Better Auth uses `MONGODB_CLIENT_URI` and stores its data in the `bechedaoDB` database. The auth API is served from `/api/auth`; the JWT plugin exposes the JWKS endpoint at `/api/auth/jwks` for integrations that verify client-issued tokens.

## Notes for contributors

- Dashboard role and navigation definitions live in `lib/dashboard.ts`.
- Marketplace calls should use the shared helpers in `lib/api/` rather than fetching the backend directly from UI components.
- Tailwind v4 theme tokens and global styles are in `app/globals.css`.
- Add shadcn components with `npx shadcn@latest add <component>`; generated components go in `components/ui/`.
- Run `npm.cmd run lint` and `npm.cmd run typecheck` after code changes. Run `npm.cmd run build` when changing routes, configuration, or authentication.
