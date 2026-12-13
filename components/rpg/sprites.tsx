import type { ReactElement } from "react"

// Original pixel-art cat, drawn on an 18×11 grid (facing right).
// k outline · o fur · s stripe · w white · g eye · p nose

const PALETTE: Record<string, string> = {
  k: "#3a1a10",
  o: "#f2a65a",
  s: "#c8742f",
  w: "#fff1dc",
  g: "#7ff0a0",
  p: "#ff8fa3",
  // adventurer: outfit follows the section theme
  h: "var(--gold-dim)",
  H: "var(--gold)",
  t: "var(--gold)",
  T: "var(--gold-dim)",
  f: "#d9a070",
  e: "#1b1024",
  c: "#f08a7a",
  r: "#3b2416",
  b: "#5a3a22",
  B: "#ffd36e",
  P: "#2c3a5e",
  S: "#2a1a12",
  R: "#e5534b",
}

const BODY = [
  "..k.........k...k.",
  ".kok.......kok.kok",
  ".kok.......koooook",
  ".kok.......kogogok",
  ".kokkkkkkkkkoopook",
  "..koosoosooowwwwwk",
  "..koosoosooowwkkk.",
  "..kooooooooowwk...",
  "..kkkkkkkkkkkkk...",
]

const TAILS = {
  up: ["..k.", ".kok", ".kok", ".kok", ".kok"],
  swish: ["....", "kkk.", "kok.", ".kok", ".kok"],
}

const LEGS = {
  a: ["..ko..ko...ko.ko..", "..kw..kw...kw.kw.."],
  b: ["...koko.....koko..", "...kwkw.....kwkw.."],
  c: ["..ko...ko.ko...ko.", "..kw...kw.kw...kw."],
}

const BLANK = ".".repeat(18)

function catRows({
  legs,
  eyes,
  tail,
}: {
  legs: "a" | "b" | "c" | "tucked"
  eyes: "open" | "closed"
  tail: "up" | "swish"
}) {
  const rows = BODY.map((row, i) => (i < 5 ? TAILS[tail][i] + row.slice(4) : row))
  if (eyes === "closed") rows[3] = rows[3].slice(0, 11) + "kokokok"
  // A tucked-in "loaf" sits two rows lower so its base lines up with the paws of the walking frames
  return legs === "tucked" ? [BLANK, BLANK, ...rows] : [...rows, ...LEGS[legs]]
}

export const CAT = {
  walkA: catRows({ legs: "a", eyes: "open", tail: "up" }),
  walkB: catRows({ legs: "b", eyes: "open", tail: "up" }),
  walkC: catRows({ legs: "c", eyes: "open", tail: "swish" }),
  sit: catRows({ legs: "tucked", eyes: "open", tail: "up" }),
  sitSwish: catRows({ legs: "tucked", eyes: "open", tail: "swish" }),
  sleep: catRows({ legs: "tucked", eyes: "closed", tail: "swish" }),
}

// Head and paws for peeking over a ledge (9×8)
export const PEEK = [
  "k.......k",
  "kk.....kk",
  "kpkkkkkpk",
  "koooooook",
  "kogoooogk",
  "kooopoook",
  "kowwwwwok",
  "kwwk.kwwk",
]
export const PEEK_BLINK = PEEK.map((r, i) => (i === 4 ? "kokoookok" : r))

// Original pixel adventurer (12×16, front view)
const HERO = [
  "....kkkk....",
  "...khhhhk...",
  "..khhhhhhk..",
  ".kHHHHHHHHk.",
  "kkkkkkkkkkkk",
  ".krffffffrk.",
  ".kfeffffefk.",
  ".kfcffffcfk.",
  "..kffwwffk..",
  "...kkkkkk...",
  ".kttTttTttk.",
  "kttttttttttk",
  "kfkbbBBbbkfk",
  "..kTttttTk..",
  "..kPPkkPPk..",
  "..kSSkkSSk..",
]
const WAVE: Record<number, string> = {
  7: ".kfcffffcfkf",
  8: "..kffwwffk.t",
  9: "...kkkkkk.t.",
  10: ".kttTttTttt.",
  11: "ktttttttttk.",
  12: "kfkbbBBbbk..",
}

export function heroRows({ wave, scarf }: { wave: boolean; scarf: boolean }) {
  const rows = HERO.map((row, i) => (wave && WAVE[i] ? WAVE[i] : row))
  if (scarf) rows[9] = wave ? "..kRRRRRRkt." : "..kRRRRRRk.."
  return rows
}

export function PixelSprite({ rows, className = "" }: { rows: string[]; className?: string }) {
  const width = rows[0].length
  const rects: ReactElement[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < width) {
      const c = row[x]
      if (c === "." || !PALETTE[c]) {
        x++
        continue
      }
      let end = x
      while (end + 1 < width && row[end + 1] === c) end++
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={end - x + 1} height={1} style={{ fill: PALETTE[c] }} />)
      x = end + 1
    }
  })
  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      className={className}
      shapeRendering="crispEdges"
      style={{ filter: "drop-shadow(0 0 1px rgb(255 241 220 / 0.8)) drop-shadow(2px 2px 0 rgb(0 0 0 / 0.55))" }}
      aria-hidden
      focusable="false"
    >
      {rects}
    </svg>
  )
}
