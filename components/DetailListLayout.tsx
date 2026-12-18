"use client"

import { useState } from "react"
import { DetailItem } from "@/content"
import { DetailView } from "@/components/DetailView"
import { cn } from "@/lib/utils"

export function DetailListLayout({ items }: { items: DetailItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex">
      <div className="w-64 shrink-0 border-r p-2 sticky top-0 h-screen overflow-y-auto" style={{ borderColor: "var(--border)" }}>
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              <button
                className={cn("text-left w-full p-3 cursor-default rounded-[var(--radius)] detail-sidebar-item", i === activeIndex && "active")}
                style={{ color: i === activeIndex ? "var(--foreground)" : "var(--color-muted)" }}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
              >
                <span className="block text-sm leading-snug">{item.title}</span>
                {item.detail.description && (
                  <span className="detail-sidebar-desc block text-sm mt-1 leading-snug" style={{ color: "var(--color-muted)" }}>
                    {item.detail.description}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <DetailView item={items[activeIndex]} />
      </div>
    </div>
  )
}
