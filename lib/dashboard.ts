import {
  BarChart3,
  Boxes,
  Heart,
  LayoutDashboard,
  MessagesSquare,
  Package,
  Settings,
  ShoppingBag,
  Tag,
  User,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

export type Role = "buyer" | "seller" | "admin"

export type DashboardSection = {
  slug: string
  label: string
  icon: LucideIcon
  description: string
}

export type StatCard = {
  label: string
  value: string
  hint: string
}

/** Anything that is not a known role falls back to the buyer dashboard. */
export function normalizeRole(role: string | null | undefined): Role {
  return role === "seller" || role === "admin" ? role : "buyer"
}

export const ROLE_LABEL: Record<Role, string> = {
  buyer: "Buyer",
  seller: "Seller",
  admin: "Admin",
}

export const OVERVIEW_SECTION: DashboardSection = {
  slug: "",
  label: "Overview",
  icon: LayoutDashboard,
  description: "Your dashboard at a glance.",
}

const PROFILE_SECTION: DashboardSection = {
  slug: "profile",
  label: "Profile",
  icon: User,
  description: "Your account details — view, edit or delete your account.",
}

const SETTINGS_SECTION: DashboardSection = {
  slug: "settings",
  label: "Settings",
  icon: Settings,
  description: "Manage your account preferences.",
}

/** Role-based sidebar navigation. Every slug maps to /dashboard/[slug]. */
export const DASHBOARD_SECTIONS: Record<Role, DashboardSection[]> = {
  buyer: [
    {
      slug: "orders",
      label: "My orders",
      icon: Package,
      description: "Track the orders you've placed and their delivery status.",
    },
    {
      slug: "wishlist",
      label: "Wishlist",
      icon: Heart,
      description: "Items you've saved for later.",
    },
    {
      slug: "messages",
      label: "Messages",
      icon: MessagesSquare,
      description: "Chats with sellers about your orders.",
    },
    PROFILE_SECTION,
    SETTINGS_SECTION,
  ],
  seller: [
    {
      slug: "listings",
      label: "My listings",
      icon: Tag,
      description: "Products you've put up for sale.",
    },
    {
      slug: "orders",
      label: "Orders",
      icon: Package,
      description: "Orders buyers placed on your listings.",
    },
    {
      slug: "earnings",
      label: "Earnings",
      icon: Wallet,
      description: "Your payouts and sales revenue.",
    },
    {
      slug: "messages",
      label: "Messages",
      icon: MessagesSquare,
      description: "Chats with your buyers.",
    },
    PROFILE_SECTION,
    SETTINGS_SECTION,
  ],
  admin: [
    {
      slug: "users",
      label: "Users",
      icon: Users,
      description: "Buyer, seller and admin accounts.",
    },
    {
      slug: "products",
      label: "Products",
      icon: Boxes,
      description: "Review the products listed on the marketplace.",
    },
    {
      slug: "orders",
      label: "Orders",
      icon: ShoppingBag,
      description: "Every order across the marketplace.",
    },
    {
      slug: "reports",
      label: "Reports",
      icon: BarChart3,
      description: "Revenue and platform activity.",
    },
    PROFILE_SECTION,
    SETTINGS_SECTION,
  ],
}

/** Overview stats per role — placeholders until real data is wired up. */
export const OVERVIEW_STATS: Record<Role, StatCard[]> = {
  buyer: [
    { label: "Orders", value: "0", hint: "No orders yet" },
    { label: "Wishlist", value: "0", hint: "Nothing saved yet" },
    { label: "Messages", value: "0", hint: "No messages yet" },
    { label: "Spent", value: "$0", hint: "Total spending" },
  ],
  seller: [
    { label: "Listings", value: "0", hint: "Nothing on sale yet" },
    { label: "Orders", value: "0", hint: "No sales yet" },
    { label: "Earnings", value: "$0", hint: "No payouts yet" },
    { label: "Messages", value: "0", hint: "No messages yet" },
  ],
  admin: [
    { label: "Users", value: "0", hint: "Accounts registered" },
    { label: "Products", value: "0", hint: "Listings to review" },
    { label: "Orders", value: "0", hint: "Orders placed" },
    { label: "Revenue", value: "$0", hint: "Platform revenue" },
  ],
}
