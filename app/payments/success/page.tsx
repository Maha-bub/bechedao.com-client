import Link from "next/link"

export default function PaymentSuccessPage() {
  return <main className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-16 text-center"><div><span className="mx-auto grid size-16 place-items-center rounded-full bg-green-100 text-3xl text-green-800">✓</span><h1 className="mt-6 text-4xl font-bold">Payment received</h1><p className="mt-3 text-muted-foreground">Your order is confirmed. You can follow its progress from your account.</p><div className="mt-7 flex justify-center gap-3"><Link href="/dashboard/user/orders" className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">View my orders</Link><Link href="/browse" className="rounded-xl border px-5 py-3 font-semibold">Keep browsing</Link></div></div></main>
}
