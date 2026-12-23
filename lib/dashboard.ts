import {
  BarChart3,
  Boxes,
  Heart,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  User,
  Users,
  Star,
  Store,
  type LucideIcon,
} from "lucide-react"

export type Role = "user" | "seller" | "admin"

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

/** Anything that is not a known role falls back to the user dashboard. */
export function normalizeRole(role: string | null | undefined): Role {
  return role === "seller" || role === "admin" ? role : "user"
}

export const ROLE_LABEL: Record<Role, string> = {
  user: "User",
  seller: "Seller",
  admin: "Admin",
}

export const dashboardSectionHref = (role: Role, slug: string) =>
  slug ? `/dashboard/${role}/${slug}` : `/dashboard/${role}`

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

/** Role-based sidebar navigation. Every slug maps to /dashboard/[slug]. */
export const DASHBOARD_SECTIONS: Record<Role, DashboardSection[]> = {
  user: [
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
    { slug: "reviews", label: "My reviews", icon: Star, description: "Reviews you have written." },
    { slug: "become-seller", label: "Become a seller", icon: Store, description: "Apply to sell on the marketplace." },
    PROFILE_SECTION,
  ],
  seller: [
    {
      slug: "listings",
      label: "My listings",
      icon: Tag,
      description: "Products you've put up for sale.",
    },
    { slug: "sales", label: "Sales", icon: Package, description: "Orders buyers placed on your listings." },
    { slug: "purchases", label: "Purchases", icon: ShoppingBag, description: "Orders you have placed as a buyer." },
    PROFILE_SECTION,
  ],
  admin: [
    {
      slug: "users",
      label: "Users",
      icon: Users,
      description: "User, seller and admin accounts.",
    },
    {
      slug: "listings",
      label: "Listings",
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
      slug: "transactions",
      label: "Transactions",
      icon: BarChart3,
      description: "Revenue and platform activity.",
    },
    { slug: "sellers", label: "Seller applications", icon: Store, description: "Review seller applications." },
    { slug: "categories", label: "Categories", icon: Tag, description: "Manage marketplace categories." },
    { slug: "reviews", label: "Reviews", icon: Star, description: "Moderate customer reviews." },
    PROFILE_SECTION,
  ],
}

/** Overview stats per role — placeholders until real data is wired up. */
export const OVERVIEW_STATS: Record<Role, StatCard[]> = {
  user: [
    { label: "Orders", value: "0", hint: "No orders yet" },
    { label: "Wishlist", value: "0", hint: "Nothing saved yet" },
    { label: "Reviews", value: "0", hint: "No reviews yet" },
    { label: "Spent", value: "$0", hint: "Total spending" },
  ],
  seller: [
    { label: "Listings", value: "0", hint: "Nothing on sale yet" },
    { label: "Orders", value: "0", hint: "No sales yet" },
    { label: "Earnings", value: "$0", hint: "No payouts yet" },
    { label: "Shipments", value: "0", hint: "No orders to ship" },
  ],
  admin: [
    { label: "Users", value: "0", hint: "Accounts registered" },
    { label: "Products", value: "0", hint: "Listings to review" },
    { label: "Orders", value: "0", hint: "Orders placed" },
    { label: "Revenue", value: "$0", hint: "Platform revenue" },
  ],
}
