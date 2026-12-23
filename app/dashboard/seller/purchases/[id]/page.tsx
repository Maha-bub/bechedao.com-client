import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import Link from "next/link"
import { getOrder } from "@/lib/api/api"
import { auth } from "@/lib/auth"
import { MutationButton, PrintReceiptButton } from "@/app/components/dashboard/dashboard-actions"

export default async function SellerPurchasePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  if (session.user.role !== "seller") redirect(`/dashboard/${session.user.role}`)
  if (session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const { id } = await params
  const result = await getOrder(id)
  if (!result.success || !result.data || result.data.buyerId !== session.user.id) notFound()
  const order = result.data
  return <div className="mx-auto max-w-3xl space-y-6"><Link href="/dashboard/seller/purchases" className="text-sm text-muted-foreground">← Purchases</Link><div className="flex items-start justify-between"><div><p className="text-sm text-muted-foreground">Order {order._id}</p><h1 className="mt-1 text-2xl font-bold">{order.title}</h1><p className="mt-2 text-xl font-semibold">৳{order.price.toLocaleString()}</p></div><PrintReceiptButton/></div><div className="rounded-xl border p-5"><p>Order status: <strong className="capitalize">{order.status}</strong></p><p className="mt-2 text-sm text-muted-foreground">Payment: {order.paymentStatus}</p><p className="mt-4 whitespace-pre-wrap text-sm">{order.shippingAddress}</p></div>{order.status === "shipped" && <MutationButton mutation="deliver-order" id={order._id} label="Mark delivered"/>}</div>
}
