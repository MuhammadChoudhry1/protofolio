import type { CSSProperties, ReactElement } from "react"

export type Scene = "meadow" | "forest" | "desert" | "snow" | "town"

// Small seeded random generator so the scenery is the same on every render
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SKY: Record<Scene, string> = {
  meadow: "linear-gradient(180deg, #0a0c1b 0%, #10233a 16%, #1b3f55 55%, #2f6560 100%)",
  forest: "linear-gradient(180deg, #0a0c1b 0%, #071711 18%, #0b2519 60%, #10331f 100%)",
  desert: "linear-gradient(180deg, #0a0c1b 0%, #241232 16%, #5a2440 55%, #b0563c 100%)",
  snow: "linear-gradient(180deg, #0a0c1b 0%, #0c1c31 16%, #163252 55%, #2b5478 100%)",
  town: "linear-gradient(180deg, #0a0c1b 0%, #0d0920 20%, #170f31 60%, #251a48 100%)",
}

function pine(key: string, x: number, base: number, h: number, color: string, snow?: string) {
  const parts: ReactElement[] = [
    <rect key={`${key}-t`} x={x - h * 0.04} y={base - h * 0.16} width={h * 0.08} height={h * 0.16} fill="#2a1a12" />,
  ]
  for (let k = 0; k < 3; k++) {
    const top = base - h + k * h * 0.24
    const bottom = top + h * 0.42
    const half = h * (0.17 + k * 0.07)
    parts.push(<polygon key={`${key}-${k}`} points={`${x},${top} ${x - half},${bottom} ${x + half},${bottom}`} fill={color} />)
    if (snow)
      parts.push(
        <polygon
          key={`${key}-s${k}`}
          points={`${x},${top} ${x - half * 0.45},${top + h * 0.18} ${x + half * 0.45},${top + h * 0.18}`}
          fill={snow}
        />,
      )
  }
  return parts
}

function Meadow() {
  const r = seeded(7)
  const flowers = Array.from({ length: 70 }, (_, i) => {
    const x = r() * 1200
    const y = 262 + r() * 54
    const c = ["#ffd36e", "#ff8fb1", "#fff4e0", "#c7a5ff"][i % 4]
    return <rect key={i} x={x} y={y} width={5} height={5} fill={c} />
  })
  const trees = [140, 420, 760, 1050].map((x, i) => (
    <g key={i}>
      <rect x={x - 6} y={178} width={12} height={34} fill="#4a2f1f" />
      <circle cx={x} cy={165} r={30} fill="#2f7a45" />
      <circle cx={x - 18} cy={178} r={20} fill="#2f7a45" />
      <circle cx={x + 18} cy={178} r={20} fill="#2f7a45" />
      <circle cx={x - 8} cy={155} r={12} fill="#4aa35c" />
    </g>
  ))
  return (
    <>
      <path d="M0 205 Q150 150 300 196 T600 186 T900 182 T1200 196 V320 H0Z" fill="#265a42" />
      {trees}
      <path d="M0 252 Q200 208 400 246 T800 240 T1200 236 V320 H0Z" fill="#3a7d4c" />
      <path d="M0 252 Q200 208 400 246 T800 240 T1200 236" fill="none" stroke="#5fb064" strokeWidth={5} />
      {flowers}
    </>
  )
}

function Forest() {
  const r = seeded(11)
  const back = Array.from({ length: 26 }, (_, i) => pine(`b${i}`, i * 48 + r() * 20, 320, 130 + r() * 90, "#0f2c1f")).flat()
  const front = Array.from({ length: 16 }, (_, i) => pine(`f${i}`, i * 80 + r() * 30, 324, 90 + r() * 70, "#06170e")).flat()
  return (
    <>
      {back}
      <rect x={0} y={296} width={1200} height={30} fill="#06140c" />
      {front}
    </>
  )
}

function Desert() {
  const r = seeded(3)
  const cactus = (x: number, h: number, key: number) => (
    <g key={key} fill="#2e5e3c">
      <rect x={x} y={300 - h} width={14} height={h} rx={6} />
      <rect x={x - 16} y={300 - h * 0.7} width={10} height={h * 0.35} rx={5} />
      <rect x={x - 16} y={300 - h * 0.45} width={22} height={9} />
      <rect x={x + 20} y={300 - h * 0.85} width={10} height={h * 0.4} rx={5} />
      <rect x={x + 8} y={300 - h * 0.5} width={22} height={9} />
      <rect x={x + 3} y={300 - h + 6} width={3} height={h - 12} fill="#4f8a5c" />
    </g>
  )
  const rocks = Array.from({ length: 14 }, (_, i) => (
    <rect key={i} x={r() * 1200} y={292 + r() * 22} width={8 + r() * 10} height={5} fill="#6b3524" />
  ))
  return (
    <>
      <polygon
        points="0,236 70,236 88,168 250,168 270,236 430,236 446,196 560,196 576,236 760,236 790,150 960,150 985,236 1200,236 1200,320 0,320"
        fill="#5e2a35"
      />
      <polygon points="88,168 250,168 246,178 92,178" fill="#7a3a40" />
      <polygon points="790,150 960,150 956,160 794,160" fill="#7a3a40" />
      <path d="M0 270 Q300 246 600 268 T1200 262 V320 H0Z" fill="#8a4a32" />
      <path d="M0 270 Q300 246 600 268 T1200 262" fill="none" stroke="#b0663f" strokeWidth={4} />
      {cactus(180, 70, 1)}
      {cactus(690, 54, 2)}
      {cactus(1080, 80, 3)}
      {rocks}
    </>
  )
}

function Snow() {
  const r = seeded(5)
  const trees = Array.from({ length: 9 }, (_, i) =>
    pine(`s${i}`, 60 + i * 135 + r() * 40, 300, 70 + r() * 40, "#1d3a55", "#eef6ff"),
  ).flat()
  return (
    <>
      <polygon points="0,230 140,110 260,200 400,80 560,215 700,120 860,210 1000,95 1200,220 1200,320 0,320" fill="#33557a" />
      <polygon points="140,110 112,134 130,130 150,140 168,134" fill="#e8f3ff" />
      <polygon points="400,80 362,114 390,108 412,120 440,112" fill="#e8f3ff" />
      <polygon points="700,120 670,146 692,140 712,150 732,145" fill="#e8f3ff" />
      <polygon points="1000,95 962,128 990,121 1014,132 1040,126" fill="#e8f3ff" />
      <polygon points="0,270 200,190 330,250 520,175 700,262 900,200 1200,262 1200,320 0,320" fill="#24415f" />
      <polygon points="520,175 494,196 515,192 532,200 548,194" fill="#dce9f6" />
      <polygon points="200,190 176,210 196,206 212,214 226,208" fill="#dce9f6" />
      <polygon points="900,200 872,222 894,217 912,225 930,219" fill="#dce9f6" />
      <path d="M0 292 Q300 270 600 288 T1200 282 V320 H0Z" fill="#dce9f6" />
      {trees}
    </>
  )
}

function Town() {
  const houses = [
    { x: 30, w: 110, h: 90 },
    { x: 160, w: 80, h: 120 },
    { x: 260, w: 130, h: 80 },
    { x: 470, w: 100, h: 110 },
    { x: 590, w: 150, h: 95, tavern: true },
    { x: 780, w: 90, h: 125 },
    { x: 890, w: 120, h: 85 },
    { x: 1040, w: 130, h: 105 },
  ]
  return (
    <>
      <path d="M0 230 Q300 200 600 226 T1200 218 V320 H0Z" fill="#140e2a" />
      {houses.map(({ x, w, h, tavern }, i) => {
        const top = 300 - h
        const windows: ReactElement[] = []
        for (let row = 0; row < Math.floor((h - 30) / 34); row++)
          for (let col = 0; col < Math.floor((w - 20) / 34); col++)
            if ((row + col + i) % 3 !== 0)
              windows.push(
                <rect key={`${row}-${col}`} x={x + 16 + col * 34} y={top + 18 + row * 34} width={14} height={16} fill="#ffcf6b" />,
              )
        return (
          <g key={i}>
            <rect x={x + w * 0.7} y={top - 46} width={12} height={30} fill="#0a0716" />
            <polygon points={`${x - 8},${top} ${x + w / 2},${top - 40} ${x + w + 8},${top}`} fill="#0a0716" />
            <rect x={x} y={top} width={w} height={h} fill="#0f0b22" />
            <g style={{ filter: "drop-shadow(0 0 6px #ffb84a)" }}>{windows}</g>
            {tavern && <rect x={x + w / 2 - 26} y={top + h - 52} width={52} height={14} fill="#a8803f" />}
          </g>
        )
      })}
      {[420, 1000].map((x) => (
        <g key={x}>
          <circle cx={x + 3} cy={236} r={22} fill="#ffcf6b" opacity={0.18} />
          <rect x={x} y={240} width={6} height={60} fill="#0a0716" />
          <rect x={x - 4} y={228} width={14} height={14} fill="#ffcf6b" />
        </g>
      ))}
      <rect x={0} y={300} width={1200} height={20} fill="#070512" />
    </>
  )
}

const STRIPS: Record<Scene, () => ReactElement> = { meadow: Meadow, forest: Forest, desert: Desert, snow: Snow, town: Town }

function Cloud({ style }: { style: CSSProperties }) {
  return (
    <svg viewBox="0 0 16 6" className="cloud absolute w-28 sm:w-36 opacity-60" style={style} shapeRendering="crispEdges">
      <path d="M3 2h4V1h4v1h2v1h2v2H1V3h2z" fill="#eaf4ff" />
    </svg>
  )
}

function SkyDecor({ scene }: { scene: Scene }) {
  const r = seeded(scene.length * 31)
  if (scene === "meadow")
    return (
      <>
        <div className="absolute right-[10%] top-[14%] h-20 w-20 rounded-full bg-[#ffd27a] shadow-[0_0_60px_20px_rgb(255_190_90/0.35)]" />
        <Cloud style={{ top: "10%", left: "8%", animationDuration: "70s" }} />
        <Cloud style={{ top: "22%", left: "55%", animationDuration: "95s", animationDelay: "-30s" }} />
      </>
    )
  if (scene === "forest")
    return (
      <>
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="firefly"
            style={{ left: `${r() * 100}%`, top: `${15 + r() * 75}%`, animationDelay: `${r() * 4}s`, animationDuration: `${3 + r() * 3}s` }}
          />
        ))}
      </>
    )
  if (scene === "desert")
    return (
      <div
        className="absolute left-1/2 bottom-[150px] md:bottom-[190px] h-56 w-56 md:h-72 md:w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#ffd66b] to-[#ff6f4e]"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 56%, transparent 56% 60%, #000 60% 68%, transparent 68% 72%, #000 72% 80%, transparent 80% 85%, #000 85%)",
        }}
      />
    )
  if (scene === "snow")
    return (
      <>
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${r() * 100}%`,
              width: 3 + Math.round(r() * 3),
              height: 3 + Math.round(r() * 3),
              animationDelay: `${-r() * 14}s`,
              animationDuration: `${9 + r() * 8}s`,
            }}
          />
        ))}
      </>
    )
  return (
    <>
      <div className="absolute right-[12%] top-[12%] h-16 w-16 rounded-full shadow-[inset_-14px_6px_0_0_#f5ecd0] rotate-[-20deg]" />
      {Array.from({ length: 30 }, (_, i) => (
        <span
          key={i}
          className="star"
          style={{ left: `${r() * 100}%`, top: `${r() * 60}%`, animationDelay: `${r() * 3}s` }}
        />
      ))}
    </>
  )
}

/** Animated 2D scenery behind a section: sky, decorations, and a landscape along the bottom. */
export function SceneBackdrop({ scene }: { scene: Scene }) {
  const Strip = STRIPS[scene]
  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden pointer-events-none" style={{ background: SKY[scene] }}>
      <SkyDecor scene={scene} />
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 w-full h-[230px] md:h-[300px]"
        shapeRendering="crispEdges"
      >
        <Strip />
      </svg>
    </div>
  )
}
