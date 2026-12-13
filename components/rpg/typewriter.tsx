"use client"

import { useEffect, useState } from "react"

export function Typewriter({ text, speed = 22, className = "" }: { text: string; speed?: number; className?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length)
      return
    }
    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= text.length) {
          window.clearInterval(id)
          return n
        }
        return n + 1
      })
    }, speed)
    return () => window.clearInterval(id)
  }, [text, speed])

  const done = count >= text.length

  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="relative block">
        {/* invisible copy reserves the final height so nothing jumps while typing */}
        <span className="invisible">{text} ▼</span>
        <span className="absolute inset-0">
          {text.slice(0, count)}
          <span className={`text-gold ${done ? "blink" : ""}`}>{done ? " ▼" : "▌"}</span>
        </span>
      </span>
    </p>
  )
}
