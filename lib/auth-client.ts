import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins"
import type { auth } from "@/lib/auth"

// Single client. Same-origin by default, so no baseURL override is needed —
// the auth handler is mounted at /api/auth in this app.
// inferAdditionalFields bridges the server `user.additionalFields` (role,
// sellerStatus, ...) into the client so signUp and useSession are fully typed.
// jwtClient mirrors the server JWT plugin (JWKS + token endpoints).
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
})

export const { signIn, signUp, signOut, useSession } = authClient
