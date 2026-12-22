"use client"

import { useEffect, useRef, useState } from "react"

export function HandwrittenText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        let i = 0
        const timer = setInterval(() => {
          i++
          setCount(i)
          if (i >= children.length) clearInterval(timer)
        }, 55)
      },
      { threshold: 0.8 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [children])

  return (
    <span ref={ref} style={{ fontFamily: "var(--font-sono)", fontSize: 14 }}>
      {children.slice(0, count)}
    </span>
  )
}
