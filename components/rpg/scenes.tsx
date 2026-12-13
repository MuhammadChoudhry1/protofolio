import type { ReactElement } from "react"

export type Scene = "title" | "meadow" | "forest" | "desert" | "snow" | "town"

const SKIES: Record<Scene, string> = {
  title: "#172430",
  meadow: "#24383a",
  forest: "#202f2c",
  desert: "#372b38",
  snow: "#273548",
  town: "#252638",
}

type PinePalette = { shade: string; needles: string; snow?: string }

const pines = {
  distant: { shade: "#243c36", needles: "#355047" },
  forest: { shade: "#172821", needles: "#294537" },
  frost: { shade: "#253748", needles: "#3a5668", snow: "#a9beca" },
} satisfies Record<string, PinePalette>

function Pine({ x, y, size = 1, palette }: { x: number; y: number; size?: number; palette: PinePalette }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill={palette.shade} d="M0 0h2v3h2v3h2v3h-2v2h4v3h2v3H7v2h4v3h2v3H2v4h-4v-4h-11v-3h2v-3h4v-2h-3v-3h2v-3h4V9h-2V6h2V3h2V0z" />
      <path fill={palette.needles} d="M-2 3h2v4h3v3H-4V8h2zm-3 9h5v3h5v2h-9v1h-4v-3h3zm-3 8h7v2h6v2h-15v-2h2z" />
      {palette.snow && <path fill={palette.snow} d="M-2 3h2v4h-3V5h1zm-3 9h4v3h-6v-1h2zm-3 8h5v2h5v1H-8z" />}
    </g>
  )
}

function Title() {
  return (
    <>
      <path fill="#263d4c" d="M0 35h19v-4h18v4h12v4h22v-5h24v-4h21v4h11v4h29v4h20v-4h21v-5h20v4h22v-6h27v-5h18v6h25v4h11v56H0z" />
      <path fill="#36535a" d="M0 48h28v-4h22v-5h13v3h11v5h21v4h29v-4h25v-5h19v4h12v3h25v-5h18v-3h22v4h23v4h27v-6h25v49H0z" />
      <path fill="#4b655f" d="M0 55h320v5H0zm0 13h320v4H0z" />
      <path fill="#3d5958" d="M0 72h320v20H0z" />
      <path fill="#768879" d="M14 60h27v1H14zm58 5h24v1H72zm41-6h16v1h-16zm26 12h33v1h-33zm36-5h26v1h-26zm72-8h24v1h-24zm25 17h29v1h-29zM30 76h35v1H30zm52 8h24v1H82z" />
      <path fill="#1d313b" d="M0 61h16v-3h21v3h14v4h-7v3h-9v4h-9v5H14v6H0zm320 10h-18v-4h-21v3h-16v4h-11v4h-14v4h-24v4h-25v6h129z" />
      <path fill="#182833" d="M0 81h19v-4h14v-4h8v-3h14v5h-6v4H38v5h-9v8H0zm320-1h-22v-3h-24v4h-19v4h-17v4h-23v3h105z" />
      <path fill="#9b7355" d="M30 55h51v3H30zm7 3h2v9h-2zm29 0h2v7h-2zm11 0h2v5h-2z" />
      <path fill="#d5aa73" d="M31 53h49v2H31zm11-4h2v4h-2zm30 0h2v4h-2z" />
      <g transform="translate(20 4)">
        <path fill="#26343b" d="M270 63h30v8h-30zm7-33h15v34h-15zm-2-4h19v5h-19zm3-5h13v5h-13zm3-3h7v3h-7z" />
        <path fill="#a48872" d="M279 34h10v29h-12v-9h2z" />
        <path fill="#d7ba8a" d="M280 35h6v6h-6zm0 15h6v7h-6zm-1-26h11v5h-11z" />
        <path fill="#f1ce85" d="M280 24h4v4h-4zm6 0h3v4h-3zm-26 3h15v1h-15zm-20 2h15v1h-15z" />
      </g>
      <path fill="#a19577" d="M111 73h23v2h-23zm6-7h8v7h-8zm7-3h1v4h-1zm63 16h19v1h-19zm-19 3h13v1h-13z" />
    </>
  )
}

function OrchardTree({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#574e3c" d="M-2 14h4v13h-4z" />
      <path fill="#365945" d="M-7 2H5v3h4v4h3v8H8v3h-18v-3h-3V9h3V5h3z" />
      <path fill="#60825a" d="M-7 5H5v3h4v4H5v3h-15V9h3z" />
      <path fill="#8aa070" d="M-6 6h8v2h-4v2h-6V8h2z" />
      <path fill="#d8ab72" d="M4 11h2v2H4zm-8 4h2v2h-2z" />
    </g>
  )
}

function Meadow() {
  return (
    <>
      <path fill="#3c5554" d="M0 41h20v-6h26v-6h20v5h21v5h28v5h32v-6h22v-9h20v-5h25v5h18v8h27v6h21v-5h24v-5h16v59H0z" />
      <path fill="#49664f" d="M0 57h24v-5h23v-4h28v3h32v4h32v3h33v-4h24v-7h28v-4h23v4h26v4h22v3h25v38H0z" />
      <OrchardTree x={32} y={28} />
      <OrchardTree x={79} y={36} />
      <OrchardTree x={239} y={28} />
      <OrchardTree x={282} y={38} />
      <path fill="#5c7451" d="M0 67h24v-4h45v3h38v4h42v-4h42v-5h32v4h36v-4h38v5h23v26H0z" />
      <path fill="#748055" d="M0 73h27v-3h35v3h36v1h25v2H81v-2H36v3H0zm185-4h32v-3h19v2h24v2h-32v2h-43z" />
      <path fill="#466c70" d="M112 92v-5h12v-5h24v-5h18v-3h24v-3h25v-3h28v-2h15v2h-12v3h-24v4h-20v4h-16v5h-21v4h-13v4z" />
      <path fill="#81a09a" d="M120 87h9v-4h19v-1h10v2h-25v4h-13zm55-8h12v-2h14v1h-9v2h-17z" />
      <path fill="#acbb84" d="M13 77h5v1h-5zm55-6h3v1h-3zm38 15h4v1h-4zm119-8h4v1h-4zm49 1h5v1h-5zm27-8h5v1h-5z" />
      <path fill="#e8c187" d="M30 79h2v2h-2zm26-3h2v2h-2zm146 9h2v2h-2zm54-10h2v2h-2zm49 9h2v2h-2z" />
      <path fill="#c2a0a7" d="M44 86h2v2h-2zm49-7h2v2h-2zm151 7h2v2h-2zm43-10h2v2h-2z" />
    </>
  )
}

function Forest() {
  const distant = [[9, 26, 1.5], [40, 32, 1.25], [64, 26, 1.5], [92, 37, 1], [121, 30, 1.5], [148, 36, 1.25], [177, 29, 1.5], [207, 38, 1], [231, 31, 1.25], [258, 28, 1.5], [286, 36, 1.25], [313, 26, 1.5]]
  const front = [[5, 38, 1.75], [35, 45, 1.5], [66, 55, 1], [100, 50, 1.25], [128, 56, 1], [199, 49, 1.25], [230, 56, 1], [270, 43, 1.5], [310, 38, 1.75]]
  return (
    <>
      <path fill="#2b3f38" d="M0 44h30v-5h25v-4h34v5h25v5h38v-6h35v-6h29v5h19v4h28v-7h28v4h29v53H0z" />
      {distant.map(([x, y, size]) => <Pine key={x} x={x} y={y} size={size} palette={pines.distant} />)}
      <path fill="#2a3b32" d="M0 73h41v-3h35v4h44v4h56v-3h49v-3h43v-2h52v22H0z" />
      {front.map(([x, y, size]) => <Pine key={x} x={x} y={y} size={size} palette={pines.forest} />)}
      <path fill="#192b25" d="M0 85h28v-3h49v2h50v3h62v-3h50v-3h48v2h33v9H0z" />
      <path fill="#5e624c" d="M143 92v-3h8v-3h6v-3h4v-3h3v3h-1v4h-4v3h-4v2z" />
      <path fill="#767256" d="M49 85h7v1h-7zm70 3h7v1h-7zm56-4h8v1h-8zm78 2h9v1h-9z" />
      <path fill="#bd805e" d="M70 85h2v-2h3v2h2v1h-7zm177 3h2v-2h3v2h2v1h-7z" />
    </>
  )
}

function Cactus({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#344b3f" d="M0 0h4v3h2v10h4V8h4v8h-2v2H6v9H0v-8h-6v-2h-2V8h4v6h4z" />
      <path fill="#697759" d="M1 3h2v22H1zm-8 7h1v5h4v2h-5zm15 5h3v-5h1v6H8z" />
    </g>
  )
}

function Desert() {
  return (
    <>
      <path fill="#694352" d="M0 56h14v-7h6v-6h5v-8h18v-2h21v4h5v7h6v7h8v6h28v-5h8v-7h9v-4h21v3h6v7h10v8h31v-8h8v-8h7v-7h8v-7h35v5h8v8h6v8h12v6h40v36H0z" />
      <path fill="#8c5960" d="M27 37h35v3h4v3H24v-3h3zm-7 11h52v2H20zm110-3h20v3h3v2h-27v-2h4zm89-12h33v3h7v2h-44v-2h4zm-10 14h56v2h-56z" />
      <path fill="#80504f" d="M0 66h23v-4h27v3h36v5h34v-3h42v-4h29v2h27v6h36v-4h32v-5h34v30H0z" />
      <path fill="#9d644e" d="M0 77h39v-4h29v-3h30v3h19v4h39v-3h28v-3h35v3h43v-3h23v-3h35v24H0z" />
      <path fill="#bb845e" d="M0 79h40v-4h28v-3h30v2H69v3H44v4H0zm183-6h31v2h44v-2h27v-3h35v2h-32v3h-28v2h-45v-2h-32z" />
      <Cactus x={36} y={57} />
      <Cactus x={180} y={63} />
      <Cactus x={277} y={55} />
      <path fill="#704c48" d="M10 87h9v2h-9zm46-3h6v2h-6zm49 5h11v1h-11zm34-4h7v1h-7zm60 2h9v2h-9zm37-4h5v1h-5zm64 3h8v2h-8z" />
    </>
  )
}

function Snow() {
  return (
    <>
      <path fill="#46566d" d="M0 60h16v-7h12v-7h10v-8h9v-9h7v-8h7v-8h8v9h8v9h8v7h10v8h12v8h15v-9h11v-10h9v-9h8v-8h7v-7h7V5h8v9h7v8h8v8h9v8h10v9h12v8h13v-7h10v-8h9v-8h7v-8h8v-7h9v7h7v8h8v9h9v8h11v8h12v35H0z" />
      <path fill="#677f96" d="M16 60v-7h12v-7h10v-8h9v-9h7v-8h7v-8h5v25h-5v10h-9v8h-8v4zm106 0V45h11V35h9v-9h8v-8h7v-7h7V5h4v32h-8v9h-9v9h-8v5zm105 0V48h10v-8h9v-8h7v-8h8v-7h5v28h-7v8h-9v7z" />
      <path fill="#bac8cc" d="M61 13h8v9h8v9h-6v-4h-6v3h-5v4H47v-5h7v-8h7zm103-8h8v9h7v8h8v8h-11v-6h-6v4h-6v5h-14v-7h7v-8h7zm97 12h9v7h7v8h8v6h-10v-5h-7v-4h-5v7h-10v-4h7v-8h1z" />
      <path fill="#536d82" d="M0 73h21v-6h21v-5h19v-5h23v5h24v7h24v4h22v-7h19v-6h18v-7h26v7h21v6h26v4h23v-7h33v29H0z" />
      <path fill="#859bac" d="M0 80h28v-5h31v-4h31v3h31v4h32v-3h32v-4h29v4h26v4h31v-4h49v17H0z" />
      <path fill="#b8cbd0" d="M0 84h40v-3h32v-3h35v3h39v3h36v-4h38v4h42v-3h58v11H0z" />
      <Pine x={29} y={60} palette={pines.frost} size={0.75} />
      <Pine x={55} y={55} palette={pines.frost} />
      <Pine x={89} y={62} palette={pines.frost} size={0.75} />
      <Pine x={235} y={58} palette={pines.frost} />
      <Pine x={263} y={62} palette={pines.frost} size={0.75} />
      <Pine x={297} y={55} palette={pines.frost} />
      <path fill="#829daf" d="M10 88h16v1H10zm99-3h11v1h-11zm45 4h15v1h-15zm53-5h12v1h-12zm65 3h14v1h-14z" />
    </>
  )
}

function House({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill="#29293b" d="M6 18h32v26H6z" />
      <path fill="#383443" d="M9 21h26v21H9zM30 1h5v13h-5z" />
      <path fill="#1a1d2c" d="M0 18h4v-4h5v-4h5V6h5V2h6v4h5v4h5v4h5v4h4v4H0z" />
      <path fill="#52444d" d="M4 17h5v-4h5V9h5V5h6v3h-5v4h-5v4h-5v4H4zM11 31h23v2H11z" />
      <path fill="#b48760" d="M11 25h7v7h-7zm15 0h7v7h-7zm-9 12h7v7h-7z" />
      <path fill="#e6b879" d="M12 26h2v4h-2zm15 0h2v4h-2z" />
      <path fill="#29293b" d="M14 24h1v8h-1zm15 0h1v8h-1zm-12 4h7v1h-7zm-5 11h7v4h-7z" />
    </g>
  )
}

function Town() {
  return (
    <>
      <path fill="#333345" d="M0 51h31v-4h22v-6h24v-6h26v4h14v5h18v6h35v-5h23v-7h31v-4h22v6h18v6h21v5h35v41H0z" />
      <path fill="#292d40" d="M0 61h18v-5h10v-8h8v8h7v10h23v-8h13v-4h15v-9h12v8h12v10h29v-7h15v-9h6v-8h9v9h7v9h16v7h23v-11h8v-6h9v6h8v8h28v-9h12v-6h14v8h18v38H0z" />
      <House x={6} y={39} />
      <House x={57} y={48} size={0.75} />
      <House x={111} y={34} size={1.125} />
      <House x={178} y={45} size={0.875} />
      <House x={226} y={36} size={1.0625} />
      <House x={283} y={47} size={0.8125} />
      <path fill="#202330" d="M0 81h54v-2h45v2h77v-2h41v2h49v-2h54v13H0zM92 63h2v19h-2zm180 1h2v17h-2z" />
      <path fill="#d3a36c" d="M90 61h6v5h-6zm180 1h6v5h-6z" />
      <path fill="#6d5960" d="M6 86h16v1H6zm66 2h10v1H72zm39-4h16v1h-16zm49 4h11v1h-11zm49-4h17v1h-17zm40 3h16v1h-16zm50-3h12v1h-12z" />
    </>
  )
}

const LANDSCAPES: Record<Scene, () => ReactElement> = {
  title: Title,
  meadow: Meadow,
  forest: Forest,
  desert: Desert,
  snow: Snow,
  town: Town,
}

const stars = [
  [4, 15], [8, 39], [10, 21], [12, 58], [16, 12], [18, 33], [20, 27], [23, 7], [27, 49],
  [31, 16], [34, 24], [37, 11], [40, 39], [44, 5], [47, 27], [52, 17], [55, 8], [56, 41],
  [60, 29], [63, 10], [65, 21], [68, 6], [72, 32], [75, 13], [77, 44], [79, 24], [83, 7],
  [85, 46], [88, 25], [91, 37], [93, 11], [96, 51], [97, 22],
]

function NightSky({ title }: { title: boolean }) {
  return (
    <>
      {stars.map(([x, y], index) => (
        <span className={index % 7 === 1 ? "star star-spark" : "star"} key={x} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${index % 5}s` }} />
      ))}
      <svg viewBox="0 0 20 20" className={title ? "scene-moon scene-moon-title" : "scene-moon"} shapeRendering="crispEdges" focusable="false">
        <path fill="#b3a083" d="M11 1H7v2H4v2H2v3H1v6h2v3h3v2h8v-2h3v-2h2v-4h-3v2h-4v-2H9V8H8V4h2V2h1z" />
        <path fill="#e7d6a9" d="M7 3H4v2H2v3H1v4h2V8h2V6h2zm-3 10h2v3h4v2H6v-1H4z" />
      </svg>
    </>
  )
}

const fireflies = [[8, 52], [11, 60], [18, 44], [25, 66], [32, 29], [73, 58], [79, 37], [86, 61], [92, 48], [94, 65]]
const snow = [3, 8, 12, 16, 20, 24, 31, 35, 42, 48, 51, 54, 62, 66, 74, 79, 83, 87, 91, 96]

function SkyDecor({ scene }: { scene: Scene }) {
  switch (scene) {
    case "title":
    case "town":
      return <NightSky title={scene === "title"} />
    case "forest":
      return fireflies.map(([x, y], index) => (
        <span key={x} className="firefly" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${index % 4}s` }} />
      ))
    case "snow":
      return snow.map((x, index) => (
        <span key={x} className="snowflake" style={{ left: `${x}%`, animationDelay: `-${(index * 7) % 23}s`, animationDuration: `${13 + (index % 5) * 2}s` }} />
      ))
    case "meadow":
      return (
        <svg viewBox="0 0 64 18" className="scene-cloud" shapeRendering="crispEdges" focusable="false">
          <path fill="#435d62" d="M0 12h7V9h7V6h8V3h10v2h10v3h8v4h14v2H0z" />
          <path fill="#5a7170" d="M7 11h7V8h8V5h10v2h10v3h8v1H30V9H19v2z" />
        </svg>
      )
    case "desert":
      return (
        <svg viewBox="0 0 24 24" className="scene-sun" shapeRendering="crispEdges" focusable="false">
          <path fill="#bd806c" d="M8 1h8v2h4v3h2v3h2v6h-2v3h-2v3h-4v2H8v-2H4v-3H2v-3H0V9h2V6h2V3h4z" />
          <path fill="#dbab81" d="M8 3h8v2h4v3h2v4H2V9h2V6h4z" />
          <path fill="#372b38" d="M2 15h20v1H2zm3 4h14v1H5z" />
        </svg>
      )
  }
}

export function SceneBackdrop({ scene }: { scene: Scene }) {
  const Landscape = LANDSCAPES[scene]
  return (
    <div aria-hidden="true" data-scene={scene} className="scene-backdrop" style={{ backgroundColor: SKIES[scene] }}>
      <SkyDecor scene={scene} />
      <svg
        viewBox="0 0 320 92"
        preserveAspectRatio="xMidYMax slice"
        className="scene-landscape"
        shapeRendering="crispEdges"
        focusable="false"
      >
        <Landscape />
      </svg>
    </div>
  )
}
