"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { sections } from "@/content"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname  = usePathname()
  const isHome    = pathname === "/"
  const [activeSlug, setActiveSlug] = useState<string>("")

  useEffect(() => {
    if (!isHome) return
    const main = document.querySelector<HTMLElement>("main")
    if (!main) return

    const update = () => {
      const vh = main.clientHeight
      const els = Array.from(document.querySelectorAll<HTMLElement>("section[id]"))
      const visible = els
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top <= vh * 0.5 && rect.bottom > vh * 0.1)
      if (visible.length) {
        visible.sort((a, b) => a.rect.top - b.rect.top)
        setActiveSlug(visible[0].el.id)
      }
    }

    update()
    main.addEventListener("scroll", update, { passive: true })
    return () => main.removeEventListener("scroll", update)
  }, [isHome])

  const scrollTo = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({ behavior: "instant", block: "start" })
  }

  return (
    <nav
      className="hidden md:flex shrink-0 md:w-56 md:h-screen md:fixed md:left-0 md:top-0 md:overflow-y-auto md:border-r flex-col py-6 px-3 z-[3]"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mb-4 px-2">
        <button
          className="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          onClick={() => isHome
            ? document.querySelector("main")?.scrollTo({ top: 0, behavior: "instant" })
            : (window.location.href = "/")
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wu-logo.png" alt="吴" className="w-7 h-7 object-contain rounded-[5px]" />
          <span className="text-base font-medium tracking-tight">Alana Wu</span>
        </button>
      </div>

      <ul className="flex flex-row flex-wrap gap-x-4 gap-y-1 md:flex-col md:gap-x-0 md:gap-y-0">
        {sections.filter((s) => s.slug !== "").map((section) => {
          const isActive = isHome
            ? activeSlug === section.slug
            : pathname === `/${section.slug}`

          return (
            <li key={section.slug}>
              {isHome ? (
                <button
                  className={cn(
                    "block text-left w-full text-sm font-medium leading-snug px-2 py-1.5 rounded-[var(--radius)] nav-item",
                    isActive ? "active" : ""
                  )}
                  style={{ color: isActive ? "var(--foreground)" : "var(--color-muted)" }}
                  onClick={() => scrollTo(section.slug)}
                >
                  {section.label}
                </button>
              ) : (
                <Link
                  href={`/${section.slug}`}
                  className={cn(
                    "block text-sm font-medium leading-snug px-2 py-1.5 rounded-[var(--radius)] nav-item",
                    isActive ? "active" : ""
                  )}
                  style={{ color: isActive ? "var(--foreground)" : "var(--color-muted)" }}
                >
                  {section.label}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
