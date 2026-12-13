"use client"

import { useEffect, useRef, useState } from "react"
import { CAT, PEEK, PEEK_BLINK, PixelSprite } from "@/components/rpg/sprites"

type Mode = "follow" | "travel" | "peek"
type Side = "top" | "left" | "right"
type Spot = { panel: Element; side: Side; t: number } // t: 0..1 along the edge
type Box = { left: number; top: number; right: number; bottom: number }

const RUN = [CAT.walkA, CAT.walkB, CAT.walkC, CAT.walkB]
const STRIDE = 18 // px travelled per leg frame
const IDLE_MS = 320 // scrolling counts as stopped after this long
const NAV_CLEARANCE = 100

/**
 * The cat lives *behind* the page content. While you scroll it runs along beside the content to
 * keep up with you; when you stop it slips behind the nearest panel and peeks out over its edge.
 */
export function RoamingCat() {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<Mode>("peek")
  const [side, setSide] = useState<Side>("top")
  const [frame, setFrame] = useState(0)
  const [blink, setBlink] = useState(false)
  const [px, setPx] = useState(8)

  useEffect(() => {
    const el = ref.current
    const inner = innerRef.current
    if (!el || !inner) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const pixel = () => (window.innerWidth < 768 ? 6 : 8)
    let P = pixel()
    setPx(P)

    const cat = {
      mode: "peek" as Mode,
      x: -200,
      y: -200,
      p: 0, // peek amount: 0 hidden behind the panel, 1 peeking out
      pTarget: 0,
      spot: null as Spot | null,
      heading: { tilt: 90, facing: 1 as 1 | -1 },
      stride: 0,
      lastScroll: -1e9,
      scrollY: window.scrollY,
      scrollDir: 1 as 1 | -1,
      velocity: 0,
      nextMove: 0,
      last: 0,
      placed: false,
    }
    let raf = 0
    const timers: number[] = []

    const changeMode = (m: Mode) => {
      cat.mode = m
      setMode(m)
    }

    // Panels that are on show and not inside another panel (a cat behind a nested panel would be hidden)
    const panels = () =>
      Array.from(document.querySelectorAll(".rpg-panel")).filter(
        (p) =>
          !p.closest("nav, header, [data-cat-skip]") &&
          !p.parentElement?.closest(".rpg-panel") &&
          !p.closest('.reveal:not([data-shown="true"])'),
      )

    const peekSize = () => ({ w: 9 * P, h: 8 * P })

    // Centre of the head for a spot: p = 0 tucked behind the panel, p = 1 peeking out
    const spotPoint = (spot: Spot, p: number) => {
      const r = spot.panel.getBoundingClientRect()
      const { w, h } = peekSize()
      const travel = 6 + h * 0.72
      if (spot.side === "top") {
        const x = r.left + 150 + Math.max(0, r.width - 210) * spot.t
        return { x, y: r.top + h / 2 + 6 - travel * p }
      }
      const y = Math.min(r.bottom - w / 2 - 20, Math.max(r.top + w / 2 + 20, r.top + r.height * spot.t))
      const dir = spot.side === "left" ? -1 : 1
      const edge = spot.side === "left" ? r.left : r.right
      return { x: edge - dir * (h / 2 + 6) + dir * travel * p, y }
    }

    const overlaps = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top

    // Places on screen where the cat can peek out without poking into other content
    const findSpots = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const list = panels()
      const rects = list.map((p) => p.getBoundingClientRect())
      const others = Array.from(document.querySelectorAll("[data-cat]")).map((c) => c.getBoundingClientRect())
      const { w, h } = peekSize()
      const spots: Spot[] = []

      list.forEach((panel, i) => {
        const r = rects[i]
        const tries: Spot[] = []
        if (r.width > 260) for (const t of [0.15, 0.5, 0.85]) tries.push({ panel, side: "top", t })
        for (const t of [0.3, 0.6]) {
          tries.push({ panel, side: "left", t })
          tries.push({ panel, side: "right", t })
        }
        const allowed = panel.getAttribute("data-cat-sides")?.split(" ")
        for (const s of tries) {
          if (allowed && !allowed.includes(s.side)) continue
          const c = spotPoint(s, 1)
          const box: Box =
            s.side === "top"
              ? { left: c.x - w / 2, right: c.x + w / 2, top: c.y - h / 2, bottom: r.top - 1 }
              : s.side === "left"
                ? { left: c.x - h / 2, right: r.left - 1, top: c.y - w / 2, bottom: c.y + w / 2 }
                : { left: r.right + 1, right: c.x + h / 2, top: c.y - w / 2, bottom: c.y + w / 2 }
          if (box.left < 4 || box.right > vw - 4) continue
          if (box.top < NAV_CLEARANCE || box.bottom > vh - 20) continue
          if (s.side === "top") {
            // Peeking out of a gap between panels is fine (it is behind both), as long as the gap shows its face
            const above = rects.filter((o, j) => j !== i && o.left < box.right && o.right > box.left && o.bottom <= r.top + 1)
            const gap = above.length ? r.top - Math.max(...above.map((o) => o.bottom)) : Infinity
            if (gap < 26) continue
          } else if (rects.some((o, j) => j !== i && overlaps(box, o))) continue
          const roomy = { left: box.left - 30, right: box.right + 30, top: box.top - 30, bottom: box.bottom + 10 }
          if (others.some((o) => overlaps(roomy, o))) continue
          spots.push(s)
        }
      })
      return spots
    }

    const sameSpot = (a: Spot, b: Spot) => a.panel === b.panel && a.side === b.side && a.t === b.t

    const pickSpot = (avoid?: Spot | null) => {
      const spots = findSpots().filter((s) => !avoid || !sameSpot(s, avoid))
      if (!spots.length) return null
      // Prefer spots near the cat, with a little randomness
      return spots
        .map((s) => {
          const c = spotPoint(s, 0)
          return { s, d: Math.hypot(c.x - cat.x, c.y - cat.y) + Math.random() * 250 }
        })
        .sort((a, b) => a.d - b.d)[0].s
    }

    const startPeek = (now: number, avoid?: Spot | null) => {
      const spot = pickSpot(avoid)
      if (!spot) return false
      cat.spot = spot
      setSide(spot.side)
      if (!cat.placed || reduced) {
        const c = spotPoint(spot, 0)
        cat.x = c.x
        cat.y = c.y
        cat.placed = true
        cat.p = reduced ? 1 : 0
        cat.pTarget = 1
        changeMode("peek")
      } else {
        changeMode("travel")
      }
      cat.nextMove = now + 7000 + Math.random() * 6000
      return true
    }

    // Runs in the space beside the content column, lagging a little behind fast scrolling
    const followPoint = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const r = panels()
        .map((p) => p.getBoundingClientRect())
        .find((b) => b.bottom > 0 && b.top < vh)
      const leftGap = r ? r.left : 0
      const rightGap = r ? vw - r.right : 0
      const runner = 11 * P + 8 // body thickness when running up or down
      const onLeft = cat.x < vw / 2
      // No room beside the content (phones): run behind it, showing through the gaps between panels
      if (Math.max(leftGap, rightGap) < runner) return { x: vw / 2, y: vh * 0.55 }
      const x = onLeft && leftGap >= runner ? leftGap / 2 : rightGap >= runner ? vw - rightGap / 2 : leftGap / 2
      const lag = Math.max(-vh * 0.22, Math.min(vh * 0.22, cat.velocity * 0.12))
      return { x, y: vh * 0.55 - lag }
    }

    const ease = (k: number, dt: number) => 1 - Math.exp(-k * dt)

    const loop = (now: number) => {
      const dt = Math.min(0.25, (now - (cat.last || now)) / 1000)
      cat.last = now
      cat.velocity *= Math.pow(0.05, dt)
      const prevX = cat.x
      const prevY = cat.y

      if (cat.mode === "follow") {
        if (now - cat.lastScroll > IDLE_MS) startPeek(now)
        const t = followPoint()
        const a = ease(7, dt)
        cat.x += (t.x - cat.x) * a
        cat.y += (t.y - cat.y) * a
        cat.heading = { tilt: 90 * cat.scrollDir, facing: 1 }
      } else if (cat.mode === "travel" && cat.spot) {
        const t = spotPoint(cat.spot, 0)
        const dx = t.x - cat.x
        const dy = t.y - cat.y
        const dist = Math.hypot(dx, dy)
        const move = Math.min(dist, Math.max(500, dist * 5) * dt)
        if (dist > 0.5) {
          cat.x += (dx / dist) * move
          cat.y += (dy / dist) * move
        }
        if (dist < 4) {
          cat.p = 0
          cat.pTarget = 1
          changeMode("peek")
        }
      } else if (cat.mode === "peek") {
        if (!cat.spot) {
          startPeek(now)
        } else {
          cat.p += (cat.pTarget - cat.p) * ease(9, dt)
          const c = spotPoint(cat.spot, cat.p)
          cat.x = c.x
          cat.y = c.y
          const r = cat.spot.panel.getBoundingClientRect()
          const offscreen = r.bottom < NAV_CLEARANCE || r.top > window.innerHeight - 20
          if (offscreen && reduced) cat.spot = null
          // Now and then duck back down and pop up somewhere else nearby
          if (!reduced && cat.pTarget === 1 && (now > cat.nextMove || offscreen)) cat.pTarget = 0
          if (!reduced && cat.pTarget === 0 && cat.p < 0.03 && !startPeek(now, cat.spot)) {
            cat.pTarget = 1
            cat.nextMove = now + 5000
          }
        }
      }

      // Running: legs keep pace with the distance covered, body points where it is going
      if (cat.mode !== "peek") {
        const mx = cat.x - prevX
        const my = cat.y - prevY
        cat.stride += Math.hypot(mx, my) + (cat.mode === "follow" ? Math.abs(cat.velocity) * dt * 0.5 : 0)
        if (cat.stride > STRIDE) {
          cat.stride = 0
          setFrame((f) => (f + 1) % 4)
        }
        if (cat.mode === "travel" && Math.hypot(mx, my) > 0.5) {
          const facing: 1 | -1 = mx < 0 ? -1 : 1
          const tilt = (Math.atan2(my, Math.abs(mx)) * 180) / Math.PI
          cat.heading = { tilt: tilt * facing, facing }
        }
      }

      const { tilt, facing } = cat.heading
      el.style.transform = `translate3d(${cat.x}px, ${cat.y}px, 0)`
      inner.style.transform =
        cat.mode === "peek" ? "translate(-50%, -50%)" : `translate(-50%, -50%) rotate(${tilt}deg) scaleX(${facing})`
      el.style.opacity = cat.placed ? "1" : "0"
      raf = requestAnimationFrame(loop)
    }

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - cat.scrollY
      cat.scrollY = y
      if (Math.abs(delta) < 1) return
      const now = performance.now()
      const dt = Math.max(0.016, (now - cat.lastScroll) / 1000)
      cat.lastScroll = now
      cat.scrollDir = delta > 0 ? 1 : -1
      cat.velocity = Math.max(-4000, Math.min(4000, cat.velocity * 0.5 + (delta / dt) * 0.5))
      if (reduced || cat.mode === "follow") return
      if (!cat.placed) {
        cat.x = window.innerWidth - 60
        cat.y = window.innerHeight * 0.55
        cat.placed = true
      }
      changeMode("follow")
    }

    const onResize = () => {
      P = pixel()
      setPx(P)
    }

    const blinker = window.setInterval(() => {
      setBlink(true)
      timers.push(window.setTimeout(() => setBlink(false), 160))
    }, 3200)

    timers.push(window.setTimeout(() => (raf = requestAnimationFrame(loop)), 600))
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.clearInterval(blinker)
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  const peeking = mode === "peek"
  const rows = peeking ? (blink ? PEEK_BLINK : PEEK) : RUN[frame]
  const rotate = side === "left" ? -90 : side === "right" ? 90 : 0

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed left-0 top-0 z-10 pointer-events-none will-change-transform"
      style={{ transform: "translate3d(-200px, -200px, 0)", opacity: 0 }}
    >
      <div ref={innerRef} style={{ width: (peeking ? 9 : 18) * px }}>
        <div style={{ transform: peeking ? `rotate(${rotate}deg)` : undefined }}>
          <PixelSprite rows={rows} className="block w-full h-auto" />
        </div>
      </div>
    </div>
  )
}
