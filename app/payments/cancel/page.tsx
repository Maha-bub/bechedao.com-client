import Link from "next/link"

export default function PaymentCancelPage() {
  return <main className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-16 text-center"><div><h1 className="text-4xl font-bold">Checkout wasn’t completed</h1><p className="mt-3 text-muted-foreground">No payment was confirmed. You can return to listings and try again.</p><Link href="/browse" className="mt-7 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Return to listings</Link></div></main>
}
