"use client"

import { useState } from "react"

interface Props {
  children: React.ReactNode
  src: string
  width?: number
}

export function CursorHoverImage({ children, src, width = 300 }: Props) {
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

      <div style={{
        position: "absolute",
        top: "calc(100% + 10px)",
        left: "50%",
        width,
        transform: "translateX(-50%)",
        clipPath: hovered ? "inset(0 0% 0 0%)" : "inset(38% 32% 38% 32%)",
        opacity: hovered ? 1 : 0,
        transition: hovered
          ? "clip-path 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease"
          : "clip-path 0.3s ease, opacity 0.25s ease",
        pointerEvents: "none",
        zIndex: 9999,
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            transform: hovered ? "scale(1)" : "scale(1.25)",
            transition: hovered
              ? "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)"
              : "transform 0.3s ease",
          }}
        />
      </div>
    </span>
  )
}
