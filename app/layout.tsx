import type { Metadata } from "next"
import { Mukta, Sono, Caveat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Mail, Rss } from "lucide-react"
import { HandwrittenText } from "@/components/HandwrittenText"
import { Sidebar } from "@/components/Sidebar"
import { MobileHeader } from "@/components/MobileHeader"
import { BrushCanvas } from "@/components/BrushCanvas"
import { ScrollSnapper } from "@/components/ScrollSnapper"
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

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "Alana Wu",
  description: "Personal site",
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  openGraph: {
    title: "Alana Wu",
    description: "Personal site",
    images: [{ url: "/images/alana/1.jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/alana/1.jpeg"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mukta.variable} ${sono.variable} ${caveat.variable}`}>
      <body className="h-screen overflow-hidden flex flex-col md:flex-row font-[family-name:var(--font-mukta)] antialiased">
        <MobileHeader />
        <Sidebar />
        <main className="flex-1 relative z-[2] md:pr-10 md:ml-56 flex flex-col overflow-y-auto pt-12 md:pt-0">
          <div className="flex-1">{children}</div>
          <footer style={{ borderTop: "1px solid var(--border)", color: "var(--color-muted)" }} className="px-5 py-8 md:px-12 md:py-10 flex flex-col gap-3 text-sm flex-shrink-0">
            <span style={{ fontSize: 16 }}>Thanks for stopping by!</span>
            <div className="flex flex-row flex-wrap gap-x-8 gap-y-3 items-center">
              <a href="https://www.linkedin.com/in/alana-wu/" target="_blank" rel="noopener noreferrer" className="footer-link flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg><span>LinkedIn</span></a>
              <a href="https://alanawu.substack.com/" target="_blank" rel="noopener noreferrer" className="footer-link flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5H2v3.5h20V5zM2 10.5V19l10-4.5 10 4.5v-8.5H2zM22 3H2v1h20V3z"/></svg><span>Substack</span></a>
              <a href="mailto:alana.t.wu@gmail.com" className="footer-link flex items-center gap-1.5"><Mail size={14} /><span>alana.t.wu@gmail.com</span></a>
            </div>
          </footer>
        </main>
        <div className="hidden md:block"><BrushCanvas /></div>
        <ScrollSnapper />
        <Analytics />
      </body>
    </html>
  )
}
