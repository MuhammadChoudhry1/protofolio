"use client"

import { useEffect, useRef, useState } from "react"
import { PixelSprite, heroRows } from "@/components/rpg/sprites"

type From = "up" | "left" | "right" | "ground"

const HIDDEN: Record<From, string> = {
  up: "translateY(0)",
  left: "translateX(0)",
  right: "translateX(0)",
  ground: "translateY(100%)",
}
const SHOWN: Record<From, string> = {
  up: "translateY(-78%)",
  left: "translateX(-82%) rotate(-10deg)",
  right: "translateX(82%) rotate(10deg)",
  ground: "translateY(0)",
}

/**
 * The adventurer: hides behind a panel (or under the ground) and pops out now and then
 * while its section is on screen, waves and says a line, then ducks back.
 * "up" / "left" / "right" sit behind the nearest panel, so give the parent `relative`.
 */
export function PopHero({
  from,
  line,
  className = "",
  scarf = false,
  delay = 900,
}: {
  from: From
  line: string
  className?: string
  scarf?: boolean
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [out, setOut] = useState(false)
  const [wave, setWave] = useState(false)
  const [dir, setDir] = useState<From>(from)
  const hideTimer = useRef<number | undefined>(undefined)

  // Panels fill the width on phones, so side peeks become pop-ups from the top edge there
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)")
    const update = () => setDir(narrow.matches && (from === "left" || from === "right") ? "up" : from)
    update()
    narrow.addEventListener("change", update)
    return () => narrow.removeEventListener("change", update)
  }, [from])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const timers: number[] = []
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
    let visible = false

    const popOut = () => {
      if (!visible) return
      setOut(true)
      window.clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => {
        setOut(false)
        later(popOut, 8000 + Math.random() * 6000)
      }, 3400)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting
        if (nowVisible && !visible) {
          visible = true
          later(popOut, delay)
        } else if (!nowVisible && visible) {
          visible = false
          timers.forEach((t) => window.clearTimeout(t))
          timers.length = 0
          window.clearTimeout(hideTimer.current)
          setOut(false)
        }
      },
      { rootMargin: "-15% 0px -15% 0px" },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(hideTimer.current)
    }
  }, [delay])

  useEffect(() => {
    if (!out) {
      setWave(false)
      return
    }
    const id = window.setInterval(() => setWave((w) => !w), 320)
    return () => window.clearInterval(id)
  }, [out])

  // Hovering a visible adventurer keeps them out a little longer
  const linger = () => {
    if (!out) return
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setOut(false), 2500)
  }

  // A side peek turned into a top pop-up on phones: tuck it in on the right, clear of the panel tab
  const converted = dir === "up" && from !== "up"

  const sprite = (
    <PixelSprite rows={heroRows({ wave, scarf })} className="block w-full h-auto" />
  )
  const bubble = out && (
    <span
      className={`absolute bottom-full mb-2 z-10 ${
        dir === "left" ? "right-1/2" : dir === "right" ? "left-1/2" : converted ? "right-0" : "left-1/2 -translate-x-1/2"
      }`}
    >
      <span className="speech">{line}</span>
    </span>
  )

  if (dir === "ground") {
    return (
      <div ref={ref} aria-hidden data-cat className={`absolute z-[5] w-12 md:w-14 ${className}`} onMouseEnter={linger}>
        {bubble}
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 ease-out" style={{ transform: out ? SHOWN.ground : HIDDEN.ground }}>
            {sprite}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      aria-hidden
      data-cat
      onMouseEnter={linger}
      className={`absolute -z-10 w-12 md:w-14 transition-transform duration-500 ease-out ${className}`}
      style={{
        transform: out ? SHOWN[dir] : HIDDEN[dir],
        transformOrigin: "bottom center",
        ...(dir === "up" ? { top: 4 } : {}),
        ...(converted ? { left: "auto", right: 20 } : {}),
      }}
    >
      {bubble}
      {sprite}
    </div>
  )
}
