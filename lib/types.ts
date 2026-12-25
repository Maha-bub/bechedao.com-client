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
  seller?: { name?: string; businessName?: string; sellerStatus?: string } | null
  status: string
  featured?: boolean
  views?: number
  createdAt?: string
  updatedAt?: string
  moderatedAt?: string
  moderatedBy?: string
  rejectionReason?: string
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
  buyer?: { name?: string; email?: string; role?: string } | null
  seller?: { name?: string; email?: string; role?: string } | null
}

export type DashboardStats = Record<string, unknown>
export type TrendPoint = { month: string; count: number }
export type RevenuePoint = { month: string; revenue: number; orders: number }
export type AdminDashboardStats = {
  totalUsers: number
  totalSellers: number
  sellers: Record<string, number>
  listingsByStatus: Record<string, number>
  totalListings: number
  totalPendingListings: number
  totalOrders: number
  revenue: number
  pendingApplications: number
  monthlyOrders: TrendPoint[]
  monthlyListings: TrendPoint[]
  monthlyApprovals: TrendPoint[]
  monthlyRevenue: RevenuePoint[]
  popularCategories: { category: string; orders: number }[]
  recentOrders: {
    _id: string
    title: string
    price: number
    status: string
    paymentStatus: string
    createdAt: string
    buyer?: { name?: string; email?: string } | null
  }[]
  recentApplications: {
    _id: string
    businessName: string
    status: string
    createdAt: string
    rejectionReason?: string
    applicant?: { name?: string; email?: string } | null
  }[]
}
export type UserRecord = {
  _id: string
  name?: string
  email?: string
  role?: string
  sellerStatus?: string
  premiumStatus?: string
  /** One-time premium price from server config (present on /users/me). */
  premiumPriceBdt?: number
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
  documentUrls?: string[]
  phone?: string
  createdAt?: string
  [key: string]: unknown
}

export type AppNotification = {
  _id: string
  type: string
  title: string
  message: string
  read: boolean
  createdAt: string
}

export type ChatMessage = { role: "user" | "assistant"; content: string }

// The only listing fields the assistant returns (section 3). Cards are
// built from these, never from text the model writes.
export type AssistantListing = {
  id: string
  title: string
  price: number
  condition: string
  location: string
  category: string
  description: string
}

export type AssistantReply = {
  reply: string
  listings: AssistantListing[]
}

export type ListingInput = Pick<
  Listing,
  "title" | "description" | "price" | "condition" | "location" | "category" | "images"
>
