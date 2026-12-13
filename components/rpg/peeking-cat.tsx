"use client"

import { useEffect, useState } from "react"
import { PEEK, PEEK_BLINK, PixelSprite } from "@/components/rpg/sprites"

/** A cat that pops its head over the top edge of a panel now and then, and ducks when the mouse comes near. */
export function PeekingCat({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const [up, setUp] = useState(false)
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUp(true)
      return
    }
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
    const cycle = (wait: number) =>
      later(() => {
        setUp(true)
        later(() => setBlink(true), 1000)
        later(() => setBlink(false), 1150)
        later(() => {
          setUp(false)
          cycle(5000 + Math.random() * 7000)
        }, 2600)
      }, wait)
    cycle(2000 + delay)
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [delay])

  return (
    <div
      aria-hidden
      onMouseEnter={() => setUp(false)}
      data-cat
      className={`absolute h-12 w-[54px] md:h-14 md:w-[63px] overflow-hidden ${className}`}
      style={{ bottom: "calc(100% - 4px)" }}
    >
      <div className="h-full transition-transform duration-300 ease-out" style={{ transform: up ? "none" : "translateY(100%)" }}>
        <PixelSprite rows={blink ? PEEK_BLINK : PEEK} className="block h-full w-full" />
      </div>
    </div>
  )
}
