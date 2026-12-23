export type ApiResult<T> = {
  success: boolean
  message: string
  data: T | null
  meta?: { page: number; limit: number; total: number; totalPages: number }
}

export type Listing = {
  _id: string
  title: string
  description: string
  price: number
  condition: string
  location: string
  category: string
  images: string[]
  sellerId: string
  status: string
  featured?: boolean
  views?: number
}

export type Category = {
  _id: string
  name: string
  image?: string
  description?: string
}

export type Order = {
  _id: string
  title: string
  image: string
  price: number
  status: string
  paymentStatus: string
  createdAt: string
}

export type DashboardStats = Record<string, unknown>
export type UserRecord = {
  _id: string
  name?: string
  email?: string
  role?: string
  sellerStatus?: string
  isBanned?: boolean
  [key: string]: unknown
}
export type Review = {
  _id: string
  orderId?: string
  rating: number
  comment?: string
  createdAt?: string
  [key: string]: unknown
}
export type SellerApplication = {
  _id: string
  userId: string
  status: string
  businessName?: string
  businessDescription?: string
  phone?: string
  createdAt?: string
  [key: string]: unknown
}

export type ListingInput = Pick<
  Listing,
  "title" | "description" | "price" | "condition" | "location" | "category" | "images"
>
