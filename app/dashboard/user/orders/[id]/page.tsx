import Link from "next/link"
import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { getOrder } from "@/lib/api/api"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { MutationButton, PrintReceiptButton, ReviewForm } from "@/app/components/dashboard/dashboard-actions"

export default async function UserOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  if (normalizeRole(session.user.role) !== "user") redirect(`/dashboard/${normalizeRole(session.user.role)}`)
  const { id } = await params
  const result = await getOrder(id)
  if (!result.success || !result.data) notFound()
  const order = result.data
  const steps = ["pending", "confirmed", "shipped", "delivered"]
  const current = steps.indexOf(order.status)
  return <div className="mx-auto max-w-3xl space-y-6"><Link href="/dashboard/user/orders" className="text-sm text-muted-foreground">← All orders</Link><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm text-muted-foreground">Order {order._id}</p><h1 className="mt-1 text-2xl font-bold">{order.title}</h1><p className="mt-2 text-xl font-semibold">৳{order.price.toLocaleString()}</p></div><PrintReceiptButton/></div><section className="rounded-2xl border p-5"><h2 className="font-semibold">Order progress</h2><ol className="mt-5 grid gap-3 sm:grid-cols-4">{steps.map((step, index) => <li key={step} className={`rounded-xl border p-3 text-sm capitalize ${index <= current ? "border-green-700 bg-green-50 text-green-900" : "text-muted-foreground"}`}><span className="block text-xs">Step {index + 1}</span>{step}</li>)}</ol><p className="mt-4 text-sm text-muted-foreground">Payment: <span className="capitalize">{order.paymentStatus}</span></p></section><section className="rounded-2xl border p-5"><h2 className="font-semibold">Delivery address</h2><p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{order.shippingAddress || "Address unavailable"}</p></section><div className="flex flex-wrap gap-2">{["pending", "confirmed"].includes(order.status) && <MutationButton mutation="cancel-order" id={order._id} label="Cancel order"/>}{order.status === "shipped" && <MutationButton mutation="deliver-order" id={order._id} label="Mark delivered"/>}</div>{order.status === "delivered" && <ReviewForm orderId={order._id}/>}</div>
}
