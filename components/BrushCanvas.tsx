"use client"

import React, { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { TrailAnimation, BrushStyle } from "./TrailAnimation"

type Theme = "cream" | "brown" | "black"

const PALETTES: Record<Theme, number[][]> = {
  cream: [
    [212, 168, 106],
    [196, 132, 110],
    [168, 197, 160],
    [164, 184, 212],
    [196, 180, 212],
    [220, 170, 160],
  ],
  brown: [
    [130,  48,  22],
    [120,  40,  70],
    [160,  68,  28],
    [185,  95,  20],
    [200, 155,  35],
    [150,  42,  30],
    [115,  38,  18],
  ],
  black: [
    [ 80, 120, 210],
    [110, 140, 230],
    [130, 100, 220],
    [160, 130, 240],
    [ 60,  90, 190],
    [170, 150, 235],
    [100, 160, 220],
  ],
}

// Pencil uses a fixed palette: graphite on light themes, light tones on dark
const PENCIL_PALETTE: Record<Theme, number[][]> = {
  cream: [[28, 22, 16], [60, 52, 44]],
  brown: [[210, 185, 155], [230, 210, 185]],  // light warm brown / tan
  black: [[200, 220, 248], [220, 232, 255]],
}

const THEMES: { id: Theme; color: string; border: string }[] = [
  { id: "cream", color: "#f0e8d8", border: "#c8bfaa" },
  { id: "brown", color: "#5c2e14", border: "#5c2e14" },
  { id: "black", color: "#060810", border: "#3a5080" },
]

type UIMode = "cursor" | BrushStyle

const CURSOR_ICON = (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor">
    <path d="M3.5 1.5 L3.5 12.5 L6.2 9.8 L8.6 15 L10.2 14.3 L7.8 9.1 L12 9.1 Z" />
  </svg>
)

const TOOL_OPTIONS: { id: UIMode; label: string; icon: React.ReactNode }[] = [
  { id: "cursor", label: "Cursor", icon: CURSOR_ICON },
  {
    id: "pencil",
    label: "Pencil",
    icon: (
      <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(45 7 7)">
          <path d="M5.6 10 V0.6 A1.4 1.4 0 0 1 8.4 0.6 V10 L7 14 Z" />
          <path d="M5.6 2.6 H8.4" />
          <path d="M6.4 12.3 H7.6" />
        </g>
      </svg>
    ),
  },
  {
    id: "marker",
    label: "Marker",
    icon: (
      <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(45 7 7)">
          <path d="M5.2 8 V0.6 A1 1 0 0 1 6.2 -0.4 H7.8 A1 1 0 0 1 8.8 0.6 V8 Z" />
          <path d="M5.2 2.4 H8.8" />
          <path d="M5.8 8 V10.2 H8.2 V8" />
          <path d="M5.8 10.2 V13.6 L8.2 12 V10.2" />
        </g>
      </svg>
    ),
  },
  {
    id: "wide",
    label: "Thin brush",
    icon: (
      <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(45 7 7)">
          <path d="M6.1 4.6 L6.3 -0.6 A0.7 0.7 0 0 1 7.7 -0.6 L7.9 4.6" />
          <path d="M5.6 4.6 H8.4 V7.8 H5.6 Z" />
          <path d="M5.6 7.8 C5.6 10.6 6 12.6 7 14.6 C8 12.6 8.4 10.6 8.4 7.8" />
        </g>
      </svg>
    ),
  },
  {
    id: "brush",
    label: "Thick brush",
    icon: (
      <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(45 7 7)">
          <path d="M6 4.4 L6.25 -0.6 A0.75 0.75 0 0 1 7.75 -0.6 L8 4.4" />
          <path d="M4.4 4.4 H9.6 V7 H4.4 Z" />
          <path d="M4.4 7 V11.2 H9.6 V7" />
        </g>
      </svg>
    ),
  },
]

export function BrushCanvas() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [theme, setTheme] = useState<Theme>("cream")
  const [uiMode, setUiMode] = useState<UIMode>(isHome ? "wide" : "cursor")

  useEffect(() => {
    if (!isHome) setUiMode("cursor")
  }, [isHome])

  useEffect(() => {
    const root = document.documentElement
    if (theme === "cream") root.removeAttribute("data-theme")
    else root.setAttribute("data-theme", theme)
  }, [theme])

  useEffect(() => {
    const themeOrder: Theme[] = ["cream", "brown", "black"]
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        setTheme(t => themeOrder[(themeOrder.indexOf(t) + 1) % themeOrder.length])
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const isDrawing = uiMode !== "cursor"
  const brushStyle = uiMode as BrushStyle
  const palette = brushStyle === "pencil" ? PENCIL_PALETTE[theme] : PALETTES[theme]

  const iconColor = (id: UIMode) =>
    theme === "black"
      ? (uiMode === id ? "#d0dcf0" : "#6880a8")
      : (uiMode === id ? "#1c1917" : "#6b6560")

  const iconBg = (id: UIMode) =>
    uiMode === id
      ? (theme === "black" ? "rgba(100,140,220,0.18)" : "rgba(0,0,0,0.08)")
      : "transparent"

  return (
    <>
      {isDrawing && <TrailAnimation key={theme} palette={palette} brushStyle={brushStyle} />}
      <div
        data-no-clear
        className="fixed right-0 top-0 w-10 h-screen z-50 flex flex-col items-center border-l"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        {/* theme circles */}
        <div className="flex flex-col items-center gap-2 pt-4 pb-3 w-full border-b" style={{ borderColor: "var(--border)" }}>
          {THEMES.map(({ id, color, border }) => (
            <button
              key={id}
              data-no-clear
              onClick={() => setTheme(id)}
              title={id}
              className="w-4 h-4 rounded-full"
              style={{
                backgroundColor: color,
                border: `1.5px solid ${border}`,
                outline: theme === id ? `1px solid ${border}` : "none",
                outlineOffset: "2px",
              }}
            />
          ))}
        </div>

        {/* cursor + drawing tools */}
        <div className="flex flex-col items-center gap-0.5 pt-2">
          {TOOL_OPTIONS.map(({ id, label, icon }) => (
            <div key={id} className="toolbar-btn">
              <button
                data-no-clear
                onClick={() => setUiMode(id)}
                className="w-7 h-7 flex items-center justify-center rounded transition-colors"
                style={{ color: iconColor(id), backgroundColor: iconBg(id) }}
              >
                {icon}
              </button>
              <span className="toolbar-tooltip">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
