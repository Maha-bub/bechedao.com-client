import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"
import type { auth } from "@/lib/auth"

// Single client. Same-origin by default, so no baseURL override is needed —
// the auth handler is mounted at /api/auth in this app.
// inferAdditionalFields bridges the server `user.additionalFields` (role)
// into the client so signUp and useSession are fully typed.
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, useSession } = authClient
