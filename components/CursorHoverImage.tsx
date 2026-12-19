"use client"

import { useState } from "react"

const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.18'/%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.08' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.12'/%3E%3C/svg%3E")`

type Variant = 1 | 2 | 3 | 4 | 5

type VariantConfig = {
  hidden: React.CSSProperties
  visible: React.CSSProperties
  enterTransition: string
  exitTransition: string
}

const VARIANTS: Record<Variant, VariantConfig> = {
  // Paper paste: drops from above, tilts left
  1: {
    hidden: { transform: "translateY(-44px) rotate(-9deg) scale(0.9)", opacity: 0 },
    visible: { transform: "translateY(0px) rotate(-3deg) scale(1)", opacity: 1 },
    enterTransition: "transform 0.62s cubic-bezier(0.34, 1.52, 0.64, 1), opacity 0.18s ease",
    exitTransition: "transform 0.22s ease, opacity 0.18s ease",
  },
  // Paper paste: slides from upper-right, tilts right
  2: {
    hidden: { transform: "translate(28px, -32px) rotate(8deg) scale(0.91)", opacity: 0 },
    visible: { transform: "translate(0px, 0px) rotate(2.5deg) scale(1)", opacity: 1 },
    enterTransition: "transform 0.55s cubic-bezier(0.22, 1.3, 0.36, 1), opacity 0.18s ease",
    exitTransition: "transform 0.22s ease, opacity 0.18s ease",
  },
  // Paper paste: drifts from upper-left, nearly straight
  3: {
    hidden: { transform: "translate(-22px, -38px) rotate(-6deg) scale(0.92)", opacity: 0 },
    visible: { transform: "translate(0px, 0px) rotate(-1deg) scale(1)", opacity: 1 },
    enterTransition: "transform 0.68s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.15s ease",
    exitTransition: "transform 0.22s ease, opacity 0.18s ease",
  },
  // Circle mask expanding from center
  4: {
    hidden: { clipPath: "circle(0% at 50% 50%)", opacity: 1 },
    visible: { clipPath: "circle(100% at 50% 50%)", opacity: 1 },
    enterTransition: "clip-path 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
    exitTransition: "clip-path 0.28s ease, opacity 0.2s ease",
  },
  // Unroll from top: clip-path sweeps down + subtle perspective curl
  5: {
    hidden: {
      clipPath: "inset(0 0 100% 0)",
      transform: "perspective(500px) rotateX(-12deg)",
      transformOrigin: "top center",
      opacity: 0,
    },
    visible: {
      clipPath: "inset(0 0 0% 0)",
      transform: "perspective(500px) rotateX(0deg)",
      transformOrigin: "top center",
      opacity: 1,
    },
    enterTransition: "clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.1s ease",
    exitTransition: "clip-path 0.28s ease, transform 0.28s ease, opacity 0.2s ease",
  },
}

interface Props {
  children: React.ReactNode
  src: string
  width?: number
  cropY?: number
  variant?: Variant
}

export function CursorHoverImage({ children, src, width = 300, cropY = 0, variant = 1 }: Props) {
  const [hovered, setHovered] = useState(false)
  const v = VARIANTS[variant]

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
        {/* animation wrapper */}
        <span style={{
          display: "block",
          overflow: "hidden",
          boxShadow: "2px 6px 24px rgba(0,0,0,0.22), 0 1px 4px rgba(0,0,0,0.1)",
          transition: hovered ? v.enterTransition : v.exitTransition,
          ...(hovered ? v.visible : v.hidden),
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
