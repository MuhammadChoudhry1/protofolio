import type { ReactElement } from "react"

// Original pixel-art cat, drawn on an 18×11 grid (facing right).
// k outline · o fur · s stripe · w white · g eye · p nose

const PALETTE: Record<string, string> = {
  k: "#2a2027",
  o: "#dca269",
  s: "#9b604b",
  w: "#efddbd",
  g: "#b7c38c",
  p: "#cd8481",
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
  B: "#e5ba7a",
  P: "#2c3a5e",
  S: "#2a1a12",
  R: "#bd736b",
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
      style={{ filter: "drop-shadow(2px 2px 0 rgb(15 15 22 / 0.65))" }}
      aria-hidden
      focusable="false"
    >
      {rects}
    </svg>
  )
}

export function AdventurerPortrait({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 66" className={className} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path fill="#354858" d="M0 0h112v66H0z" />
      <path fill="#455766" d="M0 15h112v11H0z" />
      <path fill="#546668" d="M0 26h112v10H0z" />
      <path fill="#d7ae78" d="M84 7h10v2h4v4h3v9h-3v4h-4v2H84v-2h-4v-4h-3v-9h3V9h4z" />
      <path fill="#ebc890" d="M84 7h10v2h4v4h3v3H77v-3h3V9h4z" />
      <path fill="#a17f68" d="M80 22h18v2H80zm5 4h9v2h-9z" />
      <path fill="#899083" d="M11 12h2v2h-2zm20-6h1v1h-1zm28 9h1v1h-1zm46-8h2v2h-2zM8 23h15v1H8zm18 2h10v1H26z" />
      <path fill="#394f54" d="M0 34h12v-6h9v-3h9v3h7v6h16v3h16v-4h12v-3h13v2h9v4h9v30H0z" />
      <path fill="#637b72" d="M0 39h112v7H0zm0 9h112v7H0z" />
      <path fill="#8d9a7e" d="M2 42h18v1H2zm23 5h13v1H25zm50-5h24v1H75zm30 8h7v1h-7zM8 51h15v1H8zm66-2h16v1H74z" />
      <path fill="#293c45" d="M0 57h8v-4h10v-4h13v4h9v4h36v-5h12v4h11v4h13v6H0z" />
      <path fill="#af805d" d="M0 55h35v2H0zm5 2h2v9H5zm23 0h2v9h-2z" />
      <path fill="#cfa777" d="M8 56h2v-9H8zm14 0h2v-9h-2z" />
      <g transform="translate(34 16) scale(1.25)">
        <path fill="#181b27" d="M15 4h10v2h4v3h2v7h4v4h-4v6h-3v4h-3v2h5v2h4v2h2v4H4v-4h3v-2h4v-2h4v-2h-3v-4h-3v-6H5v-4h4v-4h2V8h4z" />
        <path fill="#9f704d" d="M15 6h10v2h3v3h2v6h-4v-4H13v2h-2v-3h2V9h2z" />
        <path fill="#d7ab72" d="M17 6h7v2h-5v2h-4v3h-3v-2h2V8h3zM7 17h26v2H7z" />
        <path fill="#805942" d="M12 14h17v3H12z" />
        <path fill="#c08660" d="M13 20h14v3h3v2h-3v3h-3v3h-9v-3h-3v-3h-2v-2h3z" />
        <path fill="#e1b083" d="M14 20h12v6h-2v3h-8v-2h-3v-4h1z" />
        <path fill="#46343a" d="M12 20h4v2h-3v3h-1zm12 0h4v5h-1v-3h-3z" />
        <path fill="#221e29" d="M15 23h2v3h-2zm8 0h2v3h-2zm-5 4h4v1h-4z" />
        <path fill="#b97966" d="M14 26h2v1h-2zm11 0h2v1h-2z" />
        <path fill="#4c6270" d="M8 36h4v-2h5v-2h8v2h5v2h4v4H6v-2h2z" />
        <path fill="#658090" d="M10 36h4v-2h5v3h-3v3H9v-2h1z" />
        <path fill="#985e56" d="M14 30h12v3h-3v4h-7v-3h-2z" />
        <path fill="#c58c67" d="M16 30h8v1h-2v2h-5v1h-1z" />
        <path fill="#d7ab72" d="M24 35h3v3h-3z" />
      </g>
    </svg>
  )
}
