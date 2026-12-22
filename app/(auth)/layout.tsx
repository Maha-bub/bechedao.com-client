export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // The site header (app/components/header.tsx) is rendered by the root
  // layout, so this only provides the page canvas for the auth screens.
  return (
    <main className="flex min-h-svh items-center justify-center">
      {children}
    </main>
  )
}
