"use client"

import { useEffect, useRef, useState } from "react"
import { CAT, PixelSprite } from "@/components/rpg/sprites"

/** A cat sitting on top of a panel: tail swishing, dozes off after a while, wakes up when hovered. */
export function PanelCat({ className = "", facing = 1 }: { className?: string; facing?: 1 | -1 }) {
  const [asleep, setAsleep] = useState(false)
  const [swish, setSwish] = useState(false)
  const [bubble, setBubble] = useState(false)
  const sleepTimer = useRef<number | undefined>(undefined)
  const reduced = useRef(false)

  const doze = () => {
    window.clearTimeout(sleepTimer.current)
    sleepTimer.current = window.setTimeout(() => setAsleep(true), 6000)
  }

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    doze()
    return () => window.clearTimeout(sleepTimer.current)
  }, [])

  useEffect(() => {
    if (asleep || reduced.current) return
    const id = window.setInterval(() => setSwish((s) => !s), 650)
    return () => window.clearInterval(id)
  }, [asleep])

  const wake = () => {
    if (asleep) {
      setAsleep(false)
      setBubble(true)
      window.setTimeout(() => setBubble(false), 1300)
    }
    doze()
  }

  const rows = asleep ? CAT.sleep : swish ? CAT.sitSwish : CAT.sit

  return (
    <div
      aria-hidden
      onMouseEnter={wake}
      onClick={wake}
      data-cat
      className={`absolute w-[72px] sm:w-[90px] ${className}`}
      style={{ bottom: "calc(100% - 3px)" }}
    >
      {bubble && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1">
          <span className="speech">Mrrp?</span>
        </span>
      )}
      {asleep && (
        <span className="zzz absolute top-0 right-1">
          <span style={{ animationDelay: "0s" }}>z</span>
          <span style={{ animationDelay: "0.8s", left: 6, top: -6 }}>z</span>
          <span style={{ animationDelay: "1.6s", left: 12, top: -12 }}>Z</span>
        </span>
      )}
      <span className="block" style={{ transform: `scaleX(${facing})` }}>
        <PixelSprite rows={rows} className="block w-full h-auto" />
      </span>
    </div>
  )
}
