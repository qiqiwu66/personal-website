"use client"

import { useEffect, useRef } from "react"

const THRESHOLD = 150

function getSnapPoints(main: HTMLElement) {
  return Array.from(document.querySelectorAll<HTMLElement>("[style*='scroll-snap-align']"))
    .map((el) => ({ el, top: el.getBoundingClientRect().top + main.scrollTop }))
    .sort((a, b) => a.top - b.top)
}

export function ScrollSnapper() {
  const isSnapping = useRef(false)
  const gestureStartY = useRef(0)
  const inGesture = useRef(false)

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main")
    if (!main) return

    const doSnap = () => {
      if (isSnapping.current) return

      const scrollY = main.scrollTop
      const vh = main.clientHeight
      const points = getSnapPoints(main)
      if (!points.length) return

      const movingDown = scrollY >= gestureStartY.current

      const above = [...points].reverse().find((p) => p.top <= scrollY + 10)
      const below = points.find((p) => p.top > scrollY + 10)

      let target: { el: HTMLElement } | undefined

      if (movingDown && below && vh - (below.top - scrollY) >= THRESHOLD) {
        target = below
      } else if (!movingDown && above && below && below.top - scrollY >= THRESHOLD) {
        target = above
      } else {
        if (above && below) {
          target = scrollY - above.top <= below.top - scrollY ? above : below
        } else {
          target = above ?? below
        }
      }

      if (target) {
        isSnapping.current = true
        target.el.scrollIntoView({ behavior: "smooth", block: "start" })
        setTimeout(() => { isSnapping.current = false }, 800)
      }
    }

    const onScroll = () => {
      if (!inGesture.current && !isSnapping.current) {
        gestureStartY.current = main.scrollTop
        inGesture.current = true
      }
    }

    const onScrollEnd = () => {
      inGesture.current = false
      doSnap()
    }

    main.addEventListener("scroll", onScroll, { passive: true })

    if ("onscrollend" in main) {
      main.addEventListener("scrollend", onScrollEnd)
      return () => {
        main.removeEventListener("scroll", onScroll)
        main.removeEventListener("scrollend", onScrollEnd)
      }
    } else {
      let timer: ReturnType<typeof setTimeout>
      const debounced = () => {
        clearTimeout(timer)
        timer = setTimeout(onScrollEnd, 150)
      }
      main.addEventListener("scroll", debounced, { passive: true })
      return () => {
        main.removeEventListener("scroll", onScroll)
        main.removeEventListener("scroll", debounced)
        clearTimeout(timer)
      }
    }
  }, [])

  return null
}
