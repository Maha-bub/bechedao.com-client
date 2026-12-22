export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // The site header (app/components/header.tsx) is rendered by the root
  // layout, so this only centers the auth card beneath it.
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-sm">{children}</div>
    </main>
  )
}
