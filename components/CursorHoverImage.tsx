"use client"

import { useState } from "react"

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.18'/%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.08' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.12'/%3E%3C/svg%3E")`

interface Props {
  children: React.ReactNode
  src: string
  width?: number
  cropY?: number
}

export function CursorHoverImage({ children, src, width = 300, cropY = 0 }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <span
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span style={{
        textDecoration: "underline",
        textDecorationStyle: "dashed",
        textDecorationColor: "color-mix(in srgb, var(--color-muted) 75%, transparent)",
        textUnderlineOffset: "3px",
        cursor: "default",
      }}>
        {children}
      </span>

      {/* centering wrapper — no transition */}
      <span style={{
        position: "absolute",
        top: "calc(100% + 10px)",
        left: "50%",
        width,
        display: "block",
        transform: "translateX(-50%)",
        pointerEvents: "none",
        zIndex: 9999,
      }}>
        {/* animation wrapper: reveals from all sides, from a small centre crop out to the full image */}
        <span style={{
          display: "block",
          overflow: "hidden",
          boxShadow: "2px 6px 24px rgba(0,0,0,0.22), 0 1px 4px rgba(0,0,0,0.1)",
          clipPath: hovered ? "inset(0 0% 0 0%)" : "inset(38% 32% 38% 32%)",
          opacity: hovered ? 1 : 0,
          transition: hovered
            ? "clip-path 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease"
            : "clip-path 0.3s ease, opacity 0.25s ease",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              marginTop: cropY ? -cropY : undefined,
              marginBottom: cropY ? -cropY : undefined,
              transform: hovered ? "scale(1)" : "scale(1.25)",
              transition: hovered
                ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
                : "transform 0.3s ease",
            }}
          />
          <span style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage: NOISE,
            backgroundSize: "256px 256px, 512px 512px",
          }} />
        </span>
      </span>
    </span>
  )
}
