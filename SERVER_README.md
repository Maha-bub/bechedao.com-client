# Bechedao.com Server Guide

This repository contains the **Next.js web application and its server-side routes** for Bechedao.com. It is not the separate marketplace REST API server. The app provides the website UI, Better Auth endpoints, and a protected image upload endpoint; marketplace listings, orders, payments, reviews, and dashboard data are served by a companion API configured with `NEXT_PUBLIC_API_BASE_URL`.

## Server responsibilities

- **Authentication:** Better Auth handles email/password and optional Google sign-in at `/api/auth`. User and session records are stored in MongoDB database `bechedaoDB`.
- **Roles:** Public registration supports `user` and `seller`. New sellers start with pending status. Admin privileges are assigned outside public sign-up.
- **JWT:** Better Auth's JWT plugin exposes `/api/auth/jwks`; the app forwards issued bearer tokens to the companion API for authenticated operations.
- **Image upload:** `POST /api/images` accepts a multipart form field named `image`. It requires a signed-in admin or approved seller, an `IMGBB_API_KEY`, and a JPG, PNG, or WebP image no larger than 5 MB.
- **Marketplace API calls:** Server actions call the companion API using `NEXT_PUBLIC_API_BASE_URL`. Public listing/category calls may be anonymous; protected calls forward a Better Auth JWT.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB (local or hosted)
- The companion Bechedao marketplace API for marketplace data and operations
- Optional: Google OAuth credentials and an ImgBB API key

On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

## Local setup

1. Install dependencies from the project root:

   ```powershell
   npm.cmd install
   ```

2. Create `.env` beside `package.json` and set the values for your local services:

   ```dotenv
   # Better Auth
   BETTER_AUTH_SECRET=replace-with-a-long-random-secret
   BETTER_AUTH_BASE_URL=http://localhost:3000
   MONGODB_CLIENT_URI=mongodb://localhost:27017/bechedaoDB

   # Optional Google sign-in
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   # Companion marketplace API (use the API's actual local port and prefix)
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1

   # Optional listing image uploads
   IMGBB_API_KEY=
   ```

   Do not commit `.env` or real credentials. `NEXT_PUBLIC_API_BASE_URL` is exposed to browser code and is embedded at build time, so use the correct URL for each deployment environment.

3. Start MongoDB and the companion marketplace API using that server's own setup guide. The API URL must be reachable from the browser for direct client calls and from this app's server for server actions.

4. Start the Next.js app:

   ```powershell
   npm.cmd run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `npm.cmd run dev` | Start the local development server. |
| `npm.cmd run build` | Create a production build. |
| `npm.cmd run start` | Start the production build locally. |
| `npm.cmd run lint` | Run ESLint. |
| `npm.cmd run typecheck` | Run TypeScript checks. |

## Deployment notes

Deploy this Next.js app as a server-backed Next.js project (for example, import the repository into Vercel). Do not configure a static export: the app needs server routes for Better Auth and image uploads. Set the environment variables in the hosting provider, set `BETTER_AUTH_BASE_URL` to the deployed origin, and configure Google OAuth with the deployed origin and Better Auth callback URL when Google sign-in is enabled. The companion marketplace API and MongoDB must also be reachable from the deployed app.

## Project locations

- `lib/auth.ts` — Better Auth and MongoDB configuration
- `app/api/auth/[...all]/route.ts` — authentication route handler
- `app/api/images/route.ts` — authenticated ImgBB upload handler
- `lib/api/core.ts` — shared companion API request helper
- `lib/api/api.ts` — marketplace API server actions
