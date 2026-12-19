"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { sections } from "@/content"

export function MobileHeader() {
  const [open, setOpen] = useState(false)

  const scrollTo = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({ behavior: "instant", block: "start" })
    setOpen(false)
  }

  const scrollToTop = () => {
    document.querySelector("main")?.scrollTo({ top: 0, behavior: "instant" })
    setOpen(false)
  }

  return (
    <>
      <header
        className="md:hidden fixed top-0 left-0 right-0 h-12 z-50 flex items-center justify-between px-4 border-b"
        style={{ borderColor: "var(--border)", background: "var(--background)" }}
      >
        <button
          className="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          onClick={scrollToTop}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wu-logo.png" alt="吴" className="w-7 h-7 object-contain rounded-[var(--radius)]" />
          <span className="text-sm font-medium tracking-tight" style={{ color: "var(--foreground)" }}>
            Alana Wu
          </span>
        </button>

        <button
          className="p-2 -mr-2 flex flex-col gap-1 items-center justify-center"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-5 h-0.5 rounded" style={{ background: "var(--foreground)" }} />
          <span className="block w-5 h-0.5 rounded" style={{ background: "var(--foreground)" }} />
          <span className="block w-5 h-0.5 rounded" style={{ background: "var(--foreground)" }} />
        </button>
      </header>

      {open && (
        <div
          className="md:hidden fixed inset-0 z-[60] flex flex-col px-4 pt-4 pb-10"
          style={{ background: "var(--background)" }}
        >
          <div className="flex items-center justify-between mb-6 px-2">
            <button
              className="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
              onClick={scrollToTop}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/wu-logo.png" alt="吴" className="w-7 h-7 object-contain rounded-[var(--radius)]" />
              <span className="text-sm font-medium tracking-tight" style={{ color: "var(--foreground)" }}>
                Alana Wu
              </span>
            </button>
            <button
              onClick={() => setOpen(false)}
              className="p-2 -mr-2 hover:opacity-70 transition-opacity"
              aria-label="Close menu"
            >
              <X size={20} style={{ color: "var(--foreground)" }} />
            </button>
          </div>

          <ul className="flex flex-col">
            {sections.filter((s) => s.slug !== "").map((section) => (
              <li key={section.slug}>
                <button
                  className="block w-full text-left px-2 py-3 text-base font-medium rounded-[var(--radius)] nav-item border-b"
                  style={{ color: "var(--color-body)", borderColor: "var(--border)" }}
                  onClick={() => scrollTo(section.slug)}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
