"use server"

import { apiFetch } from "@/lib/api/core"
import type { AdminDashboardStats, ApiResult, AppNotification, AssistantReply, Category, ChatMessage, DashboardStats, Listing, ListingInput, Order, Review, SellerApplication, UserRecord } from "@/lib/types"

export async function getMyProfile(): Promise<ApiResult<UserRecord>> {
  return apiFetch<UserRecord>("/users/me")
}

export async function updateMyProfile(input: { phone?: string; address?: string; businessName?: string; businessDescription?: string }): Promise<ApiResult<UserRecord>> {
  return apiFetch<UserRecord>("/users/me", { method: "PATCH", body: input })
}

export async function getNotifications(limit = "20"): Promise<ApiResult<AppNotification[]>> {
  return apiFetch<AppNotification[]>(`/notifications?limit=${limit}`)
}

export async function markNotificationRead(id: string): Promise<ApiResult<unknown>> {
  return apiFetch(`/notifications/${encodeURIComponent(id)}/read`, { method: "PATCH" })
}

export async function getListings(query = ""): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>(`/listings${query ? `?${query}` : ""}`, { auth: false })
}

export async function getFeaturedListings(): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>("/listings/featured", { auth: false })
}

export async function getListing(id: string, authenticated = false): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>(`/listings/${encodeURIComponent(id)}`, { auth: authenticated })
}

export async function getCategories(filters: Record<string, string> = {}): Promise<ApiResult<Category[]>> {
  const query = new URLSearchParams({ ...filters })
  return apiFetch<Category[]>(`/categories${query.size ? `?${query}` : ""}`, { auth: false })
}

export async function createListing(input: ListingInput): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>("/listings", { method: "POST", body: input })
}

export async function createOrder(input: {
  listingId: string
  shippingAddress: string
}): Promise<ApiResult<Order>> {
  return apiFetch<Order>("/orders", { method: "POST", body: input })
}

export async function getMyOrders(): Promise<ApiResult<Order[]>> {
  return apiFetch<Order[]>("/orders/my")
}

export async function getOrder(id: string): Promise<ApiResult<Order & { shippingAddress?: string; buyerId?: string; sellerId?: string }>> {
  return apiFetch(`/orders/${encodeURIComponent(id)}`)
}

export async function startCheckout(input: {
  listingId: string
  shippingAddress: string
}): Promise<ApiResult<{ url: string; sessionId: string }>> {
  return apiFetch("/payments/checkout", { method: "POST", body: input })
}

export async function startSellerPremiumCheckout(): Promise<ApiResult<{ url: string; sessionId: string; amount: number }>> {
  return apiFetch("/payments/premium/checkout", { method: "POST", body: {} })
}

export async function getMyWishlist(): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>("/users/me/wishlist")
}

export async function addToWishlist(listingId: string): Promise<ApiResult<unknown>> {
  return apiFetch("/users/me/wishlist", { method: "POST", body: { listingId } })
}

export async function removeFromWishlist(listingId: string): Promise<ApiResult<unknown>> {
  return apiFetch("/users/me/wishlist", { method: "DELETE", body: { listingId } })
}

export async function applyToBecomeSeller(input: {
  businessName: string
  businessDescription: string
  phone?: string
  documentUrls?: string[]
}): Promise<ApiResult<unknown>> {
  return apiFetch("/seller-applications", { method: "POST", body: input })
}

export async function getMySellerApplication(): Promise<ApiResult<unknown>> {
  return apiFetch("/seller-applications/me")
}

export async function getFeaturedReviews(): Promise<ApiResult<unknown[]>> {
  return apiFetch<unknown[]>("/reviews/featured", { auth: false })
}

export async function getSellerReviews(sellerId: string): Promise<ApiResult<unknown[]>> {
  return apiFetch<unknown[]>(`/reviews/seller/${encodeURIComponent(sellerId)}`, { auth: false })
}

export async function createReview(input: {
  orderId: string
  rating: number
  comment?: string
}): Promise<ApiResult<unknown>> {
  return apiFetch("/reviews", { method: "POST", body: input })
}

export async function getDashboardStats(role: "user" | "seller" | "admin") {
  return apiFetch<DashboardStats>(`/stats/${role}`)
}

export async function getAdminDashboardStats(): Promise<ApiResult<AdminDashboardStats>> {
  return apiFetch<AdminDashboardStats>("/stats/admin")
}

export async function getMyListings(): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>("/listings/mine?limit=50")
}

export async function updateListing(id: string, input: Partial<ListingInput>): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>(`/listings/${encodeURIComponent(id)}`, { method: "PATCH", body: input })
}

export async function deleteListing(id: string): Promise<ApiResult<unknown>> {
  return apiFetch(`/listings/${encodeURIComponent(id)}`, { method: "DELETE" })
}

export async function getAdminListings(filters: Record<string, string> = {}): Promise<ApiResult<Listing[]>> {
  const query = new URLSearchParams({ limit: "10", ...filters })
  return apiFetch<Listing[]>(`/listings/admin?${query}`)
}

export async function setListingStatus(id: string, status: "approved" | "rejected" | "sold", reason?: string): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>(`/listings/${encodeURIComponent(id)}/status`, { method: "PATCH", body: { status, ...(reason ? { reason } : {}) } })
}

export async function setListingFeatured(id: string, featured: boolean): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>(`/listings/${encodeURIComponent(id)}/feature`, { method: "PATCH", body: { featured } })
}

export async function getSellerSales(): Promise<ApiResult<Order[]>> {
  return apiFetch<Order[]>("/orders/sales?limit=50")
}

export async function getAdminOrders(filters: Record<string, string> = {}): Promise<ApiResult<Order[]>> {
  return apiFetch<Order[]>(`/orders?${new URLSearchParams({ limit: "10", ...filters })}`)
}

export async function changeOrderStatus(id: string, action: "cancel" | "shipped" | "delivered" | "refund"): Promise<ApiResult<Order>> {
  return apiFetch<Order>(`/orders/${encodeURIComponent(id)}/${action}`, { method: "PATCH" })
}

export async function getMyReviews(): Promise<ApiResult<Review[]>> {
  return apiFetch<Review[]>("/reviews/my?limit=50")
}

export async function getAdminReviews(filters: Record<string, string> = {}): Promise<ApiResult<Review[]>> {
  return apiFetch<Review[]>(`/reviews?${new URLSearchParams({ limit: "10", ...filters })}`)
}

export async function deleteReview(id: string): Promise<ApiResult<unknown>> {
  return apiFetch(`/reviews/${encodeURIComponent(id)}`, { method: "DELETE" })
}

export async function getSellerApplications(filters: Record<string, string> = {}): Promise<ApiResult<SellerApplication[]>> {
  const query = new URLSearchParams({ limit: "10", ...filters })
  return apiFetch<SellerApplication[]>(`/seller-applications?${query}`)
}

export async function decideSellerApplication(id: string, status: "approved" | "rejected", reason?: string): Promise<ApiResult<SellerApplication>> {
  return apiFetch<SellerApplication>(`/seller-applications/${encodeURIComponent(id)}`, { method: "PATCH", body: { status, ...(reason ? { reason } : {}) } })
}

export async function getAdminUsers(filters: Record<string, string> = {}): Promise<ApiResult<UserRecord[]>> {
  return apiFetch<UserRecord[]>(`/users?${new URLSearchParams({ limit: "10", ...filters })}`)
}

export async function setUserBanned(id: string, banned: boolean): Promise<ApiResult<UserRecord>> {
  return apiFetch<UserRecord>(`/users/${encodeURIComponent(id)}/ban`, { method: "PATCH", body: { banned } })
}

export async function promoteUser(id: string, role: "seller" | "admin"): Promise<ApiResult<UserRecord>> {
  return apiFetch<UserRecord>(`/users/${encodeURIComponent(id)}/promote`, { method: "PATCH", body: { role } })
}

export async function createCategory(input: { name: string; image?: string; description?: string }): Promise<ApiResult<Category>> {
  return apiFetch<Category>("/categories", { method: "POST", body: input })
}

export async function updateCategory(id: string, input: { name?: string; image?: string; description?: string }): Promise<ApiResult<Category>> {
  return apiFetch<Category>(`/categories/${encodeURIComponent(id)}`, { method: "PATCH", body: input })
}

export async function deleteCategory(id: string): Promise<ApiResult<unknown>> {
  return apiFetch(`/categories/${encodeURIComponent(id)}`, { method: "DELETE" })
}

export async function getAdminPayments(filters: Record<string, string> = {}): Promise<ApiResult<Record<string, unknown>[]>> {
  return apiFetch<Record<string, unknown>[]>(`/payments?${new URLSearchParams({ limit: "10", ...filters })}`)
}

export async function getAdminUser(id: string): Promise<ApiResult<UserRecord>> {
  return apiFetch<UserRecord>(`/users/${encodeURIComponent(id)}`)
}

export async function askAssistant(input: {
  message: string
  history?: ChatMessage[]
}): Promise<ApiResult<AssistantReply>> {
  return apiFetch<AssistantReply>("/assistant/chat", {
    method: "POST",
    body: { message: input.message, history: input.history ?? [] },
    auth: false,
    forwardVisitorIp: true,
  })
}
