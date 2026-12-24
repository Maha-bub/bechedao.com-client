import Link from "next/link"
import { notFound } from "next/navigation"
import { getOrder } from "@/lib/api/api"
import { requireRole } from "@/lib/require-role"

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("admin")
  const { id } = await params
  const result = await getOrder(id)
  if (!result.success || !result.data) notFound()
  const order = result.data
  return <main className="mx-auto max-w-3xl space-y-6"><Link href="/dashboard/admin/orders" className="text-sm text-muted-foreground">← All orders</Link><header><p className="text-sm text-muted-foreground">Order {order._id}</p><h1 className="mt-1 text-2xl font-bold">{order.title}</h1></header><section className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2"><Detail label="Price" value={`৳${order.price.toLocaleString()}`}/><Detail label="Order status" value={order.status}/><Detail label="Payment status" value={order.paymentStatus}/><Detail label="Created" value={new Date(order.createdAt).toLocaleString()}/><Detail label="Buyer" value={order.buyer?.name ? `${order.buyer.name} (${order.buyer.email ?? "no email"})` : order.buyerId}/><Detail label="Seller" value={order.seller?.name ? `${order.seller.name} (${order.seller.email ?? "no email"})` : order.sellerId}/><Detail label="Shipping address" value={order.shippingAddress}/></section><p className="text-sm text-muted-foreground">Order progress is controlled by the existing buyer, seller and payment workflows.</p></main>
}

function Detail({ label, value }: { label: string; value: unknown }) { return <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 break-words text-sm capitalize">{typeof value === "string" && value ? value : "—"}</p></div> }
