import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { AssistantWidget } from "@/app/components/assistant-widget"
import { Header } from "@/app/components/header"
import { SiteFooter } from "@/app/components/site-footer"
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Bechedaw.com | Good things deserve another chapter",
  description: "Discover and sell useful, pre-loved finds on Bechedaw.com.",
}

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <SiteFooter />
          <AssistantWidget />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
