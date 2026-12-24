import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Seller photos are uploaded through the imgbb route handler; picsum
    // and example.com are used by seeded/demo listings.
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "example.com" },
    ],
  },
}

export default nextConfig
