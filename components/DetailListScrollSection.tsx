"use client"

import { useState, useEffect, useRef } from "react"
import { DetailItem } from "@/content"
import { DetailView } from "@/components/DetailView"
import { cn } from "@/lib/utils"

export function DetailListScrollSection({ items }: { items: DetailItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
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
    <div className="flex items-start">
      {/* sticky inner sidebar */}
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

      {/* scrollable detail panels — each is a scroll-snap point */}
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
  )
}
