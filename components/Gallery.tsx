"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { GalleryItem } from "@/content"

function splitColumnsWithIndex<T>(items: T[], cols: number): Array<Array<{ item: T; idx: number }>> {
  const columns: Array<Array<{ item: T; idx: number }>> = Array.from({ length: cols }, () => [])
  items.forEach((item, i) => columns[i % cols].push({ item, idx: i }))
  return columns
}

function Lightbox({
  items,
  startIndex,
  onClose,
}: {
  items: GalleryItem[]
  startIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(startIndex)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = "" }
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") setCurrent((c) => (c + 1) % items.length)
      if (e.key === "ArrowLeft") setCurrent((c) => (c - 1 + items.length) % items.length)
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [items.length, onClose])

  const item = items[current]

  return createPortal(
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center" style={{ zIndex: 200 }}
      onClick={onClose}
    >
      <div
        className="flex flex-col items-center gap-3 max-h-screen px-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.src}
          alt={item.caption}
          className="max-h-[90vh] max-w-full object-contain"
        />
        {item.caption && (
          <p className="text-caption text-center text-white">{item.caption}</p>
        )}
      </div>
    </div>,
    document.body
  )
}

export function Gallery({ items, natural, intro, introItems }: { items: GalleryItem[]; natural?: boolean; intro?: string; introItems?: string[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (natural) {
    const columns2 = splitColumnsWithIndex(items, 2)
    const columns3 = splitColumnsWithIndex(items, 3)

    const renderColumns = (columns: ReturnType<typeof splitColumnsWithIndex<GalleryItem>>) =>
      columns.map((col, ci) => (
        <div key={ci} className="flex-1 flex flex-col gap-3">
          {col.map(({ item, idx }) => (
            <div key={idx} className="flex flex-col gap-1.5 cursor-pointer" onClick={() => setLightboxIndex(idx)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-auto"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
              />
              {item.caption && (
                <p className="text-caption text-center">{item.caption}</p>
              )}
            </div>
          ))}
        </div>
      ))

    return (
      <>
        {(intro || introItems) && (
          <div className="mb-6">
            {intro && intro.split("\n").map((line, i) => (
              <p key={i} className={i > 0 ? "text-small-muted italic mb-2" : "text-body mb-1"}>{line}</p>
            ))}
            {introItems && (
              <>
                {/* Mobile: single column */}
                <ul className="md:hidden space-y-0.5">
                  {introItems.map((item, i) => (
                    <li key={i} className="text-body-muted">– {item}</li>
                  ))}
                </ul>
                {/* Desktop: two columns */}
                <div className="hidden md:flex gap-12">
                  {[introItems.slice(0, Math.ceil(introItems.length / 2)), introItems.slice(Math.ceil(introItems.length / 2))].map((col, ci) => (
                    <ul key={ci} className="space-y-0.5">
                      {col.map((item, i) => (
                        <li key={i} className="text-body-muted">– {item}</li>
                      ))}
                    </ul>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        <div className="flex md:hidden gap-3">{renderColumns(columns2)}</div>
        <div className="hidden md:flex gap-3">{renderColumns(columns3)}</div>
        {lightboxIndex !== null && (
          <Lightbox items={items} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
        )}
      </>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 cursor-pointer"
            onClick={() => setLightboxIndex(i)}
          >
            <div className="aspect-square bg-stone-100 overflow-hidden">
              {item.src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none"
                  }}
                />
              )}
            </div>
            {item.caption && (
              <p className="text-caption text-center">{item.caption}</p>
            )}
          </div>
        ))}
      </div>
      {lightboxIndex !== null && (
        <Lightbox items={items} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </>
  )
}
