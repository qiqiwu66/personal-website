import type { Metadata } from "next"
import { Mukta, Sono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Sidebar } from "@/components/Sidebar"
import { BrushCanvas } from "@/components/BrushCanvas"
import "./globals.css"

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
})

const sono = Sono({
  variable: "--font-sono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "Alana Wu",
  description: "Personal site",
  icons: { icon: "/wu-logo.png" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mukta.variable} ${sono.variable} h-full`}>
      <body className="h-full flex flex-col md:flex-row font-[family-name:var(--font-mukta)] antialiased overscroll-none">
        <Sidebar />
        <main className="flex-1 md:overflow-y-auto overscroll-none relative z-[2]">
          {children}
        </main>
        <BrushCanvas />
        <Analytics />
      </body>
    </html>
  )
}
