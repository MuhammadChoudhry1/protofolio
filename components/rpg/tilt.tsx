"use client"

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type PointerEvent } from "react"

type TiltProps = ComponentPropsWithoutRef<"div"> & {
  /** Strongest lean in degrees, reached at the box's edges */
  max?: number
  as?: "div" | "article" | "li"
}

/**
 * A box that leans toward the mouse, with a soft glow that follows the cursor.
 * Mouse only: touch screens and reduced-motion settings get a still box.
 */
export function Tilt({ max = 6, as: Tag = "div", className = "", children, onPointerMove, onPointerLeave, ...rest }: TiltProps) {
  const ref = useRef<HTMLElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const el = ref.current
    if (!enabled || !el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty("--ry", `${((px - 0.5) * 2 * max).toFixed(2)}deg`)
    el.style.setProperty("--rx", `${(-(py - 0.5) * 2 * max).toFixed(2)}deg`)
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`)
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`)
    el.dataset.tilting = ""
  }

  const leave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
    delete el.dataset.tilting
  }

  const Box = Tag as "div" // same props for every tag used here
  return (
    <Box
      ref={ref as never}
      className={`tilt ${className}`}
      onPointerMove={move}
      onPointerLeave={leave}
      {...rest}
    >
      <span aria-hidden className="tilt-glow" />
      {children}
    </Box>
  )
}
