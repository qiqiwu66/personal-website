"use client"

import { useEffect, useRef } from "react"

const THRESHOLD = 300
const SNAP_DURATION = 550 // ms

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

function ease(t: number) {
  return 0.35 * t + 0.65 * easeInOutSine(t)
}

function getSnapPoints(main: HTMLElement) {
  return Array.from(document.querySelectorAll<HTMLElement>("[style*='scroll-snap-align']"))
    .map((el) => ({ el, top: el.getBoundingClientRect().top + main.scrollTop }))
    .sort((a, b) => a.top - b.top)
}

export function ScrollSnapper() {
  const isSnapping = useRef(false)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (min-width: 768px)").matches) return
    const main = document.querySelector<HTMLElement>("main")
    if (!main) return

    const snap = (targetTop: number) => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
      isSnapping.current = true

      const startTop = main.scrollTop
      const distance = targetTop - startTop
      const startTime = performance.now()

      const frame = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / SNAP_DURATION, 1)
        main.scrollTop = startTop + distance * ease(progress)

        if (progress < 1) {
          rafId.current = requestAnimationFrame(frame)
        } else {
          rafId.current = null
          isSnapping.current = false
        }
      }

      rafId.current = requestAnimationFrame(frame)
    }

    const doSnap = () => {
      if (isSnapping.current) return

      const scrollY = main.scrollTop
      const vh = main.clientHeight
      const points = getSnapPoints(main)
      if (!points.length) return

      const below = points.find((p) => p.top > scrollY + 10)
      if (!below) return

      const belowShowing = vh - (below.top - scrollY)
      if (belowShowing >= THRESHOLD) {
        snap(below.top)
      }
    }

    const onScrollEnd = () => {
      if (!isSnapping.current) doSnap()
    }

    if ("onscrollend" in window) {
      main.addEventListener("scrollend", onScrollEnd)
      return () => {
        main.removeEventListener("scrollend", onScrollEnd)
        if (rafId.current !== null) cancelAnimationFrame(rafId.current)
      }
    } else {
      let timer: ReturnType<typeof setTimeout>
      const debounced = () => {
        clearTimeout(timer)
        timer = setTimeout(onScrollEnd, 150)
      }
      main.addEventListener("scroll", debounced, { passive: true })
      return () => {
        main.removeEventListener("scroll", debounced)
        clearTimeout(timer)
        if (rafId.current !== null) cancelAnimationFrame(rafId.current)
      }
    }
  }, [])

  return null
}
