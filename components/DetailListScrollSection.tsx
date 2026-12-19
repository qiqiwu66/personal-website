"use client"

import { useState, useEffect, useRef } from "react"
import { DetailItem } from "@/content"
import { DetailView } from "@/components/DetailView"
import { cn } from "@/lib/utils"

export function DetailListScrollSection({ items, label, maxItems }: { items: DetailItem[]; label?: string; maxItems?: number }) {
  const displayItems = maxItems ? items.slice(0, maxItems) : items
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileActive, setMobileActive] = useState(0)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // pick the topmost intersecting panel
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (intersecting.length > 0) {
          const idx = panelRefs.current.indexOf(intersecting[0].target as HTMLDivElement)
          if (idx !== -1) setActiveIndex(idx)
        }
      },
      { rootMargin: "-10% 0px -50% 0px", threshold: 0 }
    )
    panelRefs.current.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const scrollToItem = (i: number) => {
    panelRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      {/* Mobile: tab nav layout */}
      <div className="md:hidden">
        {label && (
          <div className="px-4 pt-6 pb-4 border-b" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>{label}</h2>
          </div>
        )}

        {/* Subpage list */}
        <div className="border-b" style={{ borderColor: "var(--border)" }}>
          {displayItems.map((item, i) => (
            <button
              key={i}
              className={cn(
                "block w-full text-left px-4 py-1.5 text-sm border-b detail-sidebar-item",
                i === mobileActive && "active"
              )}
              style={{
                color: i === mobileActive ? "var(--foreground)" : "var(--color-muted)",
                borderColor: "var(--border)",
              }}
              onClick={() => setMobileActive(i)}
            >
              <span className="font-medium leading-snug">{item.title}</span>
              {item.subtitle && (
                <span className="block text-xs mt-0.5" style={{ color: "var(--color-muted)" }}>{item.subtitle}</span>
              )}
            </button>
          ))}
        </div>

        {/* Active subpage content */}
        <div className="px-4 py-6">
          <DetailView item={displayItems[mobileActive] ?? displayItems[0]} />
        </div>
      </div>

      {/* Desktop: sticky sidebar + snap panels */}
      <div className="hidden md:flex items-start">
        <div
          className="w-56 shrink-0 sticky top-0 h-screen overflow-y-auto border-r p-2"
          style={{ borderColor: "var(--border)" }}
        >
          <ul>
            {items.map((item, i) => (
              <li key={i}>
                <button
                  className={cn(
                    "text-left w-full px-2 py-2 cursor-default rounded-[var(--radius)] detail-sidebar-item",
                    i === activeIndex && "active"
                  )}
                  style={{ color: i === activeIndex ? "var(--foreground)" : "var(--color-muted)" }}
                  onClick={() => scrollToItem(i)}
                >
                  <span className="block text-sm leading-snug">{item.title}</span>
                  {item.subtitle && (
                    <span className="block text-sm mt-1 leading-snug" style={{ color: "var(--color-muted)" }}>
                      {item.subtitle}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1 min-w-0">
          {items.map((item, i) => (
            <div
              key={i}
              ref={(el) => { panelRefs.current[i] = el }}
              className="min-h-screen p-6"
              style={{
                scrollSnapAlign: "start",
                scrollSnapStop: "always",
                borderTop: i > 0 ? "1px solid var(--border)" : undefined,
              }}
            >
              {item.title && (
                <h2 className="text-lg font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                  {item.title}
                  {item.year && <span className="ml-2 font-normal text-caption">{item.year}</span>}
                </h2>
              )}
              <DetailView item={item} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
