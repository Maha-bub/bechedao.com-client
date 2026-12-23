import "server-only"

import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import type { ApiResult } from "@/lib/types"

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE"
  body?: unknown
  auth?: boolean
}

export async function apiFetch<T>(
  path: string,
  options: ApiOptions = {},
): Promise<ApiResult<T>> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
  if (!baseUrl) {
    return { success: false, message: "API URL is not configured", data: null }
  }

  try {
    const requestHeaders = new Headers({ "Content-Type": "application/json" })
    if (options.auth !== false) {
      const token = await auth.api.getToken({ headers: await headers() })
      if (token?.token) requestHeaders.set("Authorization", `Bearer ${token.token}`)
    }

    const response = await fetch(`${baseUrl}${path}`, {
      method: options.method ?? "GET",
      headers: requestHeaders,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: "no-store",
    })
    const result = (await response.json()) as ApiResult<T>
    return {
      success: response.ok && result.success,
      message: result.message ?? "Request failed",
      data: result.data ?? null,
      meta: result.meta,
    }
  } catch {
    return { success: false, message: "Could not connect to the marketplace", data: null }
  }
}
