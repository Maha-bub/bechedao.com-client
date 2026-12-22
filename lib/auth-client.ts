import { createAuthClient } from "better-auth/react"

// Single client. Same-origin by default, so no baseURL override is needed —
// the auth handler is mounted at /api/auth in this app.
export const authClient = createAuthClient()

export const { signIn, signUp, signOut, useSession } = authClient
