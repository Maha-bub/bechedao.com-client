"use server"

import { apiFetch } from "@/lib/api/core"
import type { ApiResult, Category, Listing, ListingInput, Order } from "@/lib/types"

export async function getListings(query = ""): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>(`/listings${query ? `?${query}` : ""}`, { auth: false })
}

export async function getFeaturedListings(): Promise<ApiResult<Listing[]>> {
  return apiFetch<Listing[]>("/listings/featured", { auth: false })
}

export async function getListing(id: string): Promise<ApiResult<Listing>> {
  return apiFetch<Listing>(`/listings/${encodeURIComponent(id)}`, { auth: false })
}

export async function getCategories(): Promise<ApiResult<Category[]>> {
  return apiFetch<Category[]>("/categories", { auth: false })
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

export async function startCheckout(input: {
  listingId: string
  shippingAddress: string
}): Promise<ApiResult<{ url: string; sessionId: string }>> {
  return apiFetch("/payments/checkout", { method: "POST", body: input })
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
