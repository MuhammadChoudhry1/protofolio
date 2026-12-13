import type { CSSProperties } from "react"
import { FileDown, Github, Linkedin, Mail } from "lucide-react"
import { Typewriter } from "@/components/rpg/typewriter"
import { PanelCat } from "@/components/rpg/panel-cat"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { AdventurerPortrait } from "@/components/rpg/sprites"
import { Tilt } from "@/components/rpg/tilt"
import { portfolioContact } from "@/lib/portfolio-contact"

const attributes = [
  { label: "Guild", value: "Ulster University" },
  { label: "Status", value: "Open to new quests", live: true },
]

const bars = [
  { label: "HP", color: "var(--hp)", fill: "100%", note: "100 / 100", delay: "0.3s" },
  { label: "MP", color: "var(--mp)", fill: "100%", note: "100 / 100", delay: "0.5s" },
  { label: "XP", color: "var(--xp)", fill: "82%", note: "Next level: joining your team", delay: "0.7s" },
]

const socials = [
  { href: portfolioContact.github, label: "GitHub", Icon: Github, external: true },
  { href: portfolioContact.linkedIn, label: "LinkedIn", Icon: Linkedin, external: true },
  { href: `mailto:${portfolioContact.email}`, label: "Email", Icon: Mail, external: false },
]

export function HeroSection() {
  return (
    <section className="harbour-hero relative flex min-h-svh items-center px-5 pt-28 pb-24 sm:px-8 lg:pt-24 lg:pb-32">
      <SceneBackdrop scene="title" />
      <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <div className="min-w-0">
          <p className="hero-role font-pixel tracking-[0.15em] uppercase">Computer Science Graduate</p>
          <h1 className="hero-name my-5 font-pixel text-parchment">
            Muhammad <span className="block text-gold">Choudhry</span>
          </h1>
          <Typewriter
            className="max-w-md text-lg leading-relaxed text-parchment/90 sm:text-2xl"
            text="I build web and mobile apps, work with data, and make games in Unity."
          />

          <div className="mt-8 grid grid-cols-2 items-center gap-3 sm:flex sm:flex-wrap">
            <a href="#about" className="pixel-btn px-2 text-sm sm:px-5 sm:text-base">
              <span aria-hidden>▶</span> Press Start
            </a>
            <a href="/muhammad-choudhry-cv.pdf" download className="pixel-btn pixel-btn-ghost whitespace-nowrap px-2 text-sm sm:px-5 sm:text-base">
              <FileDown className="size-4 shrink-0 sm:size-5" aria-hidden />
              Download CV
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#contact" className="hero-contact font-pixel text-lg">Contact</a>
            {socials.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="hero-social"
              >
                <Icon className="h-4 w-4" aria-hidden />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
        </div>

        <Tilt max={2.5} className="rpg-panel character-card mx-auto w-full max-w-md">
          <PanelCat className="right-6" facing={-1} />
          <div className="flex items-center justify-between gap-3 px-4 py-3 font-pixel text-sm text-gold sm:px-6">
            <span>Character Status</span>
            <span className="text-muted-foreground">Belfast, UK</span>
          </div>
          <AdventurerPortrait className="block w-full border-y border-gold-dim" />
          <div className="px-4 py-5 sm:px-6">
            <dl className="grid gap-2 border-b border-gold-dim/35 pb-4 text-sm">
              {attributes.map((attr) => (
                <div key={attr.label} className="flex items-center justify-between gap-3">
                  <dt className="font-pixel text-muted-foreground">{attr.label}</dt>
                  <dd className="flex items-center gap-2 text-right text-parchment">
                    {attr.live && <span className="inline-block size-2 shrink-0 bg-xp" aria-hidden />}
                    {attr.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 space-y-2.5">
              {bars.map((bar) => (
                <div key={bar.label} className="grid grid-cols-[1.5rem_1fr] items-center gap-3">
                  <span className="font-pixel text-xs" style={{ color: bar.color }}>{bar.label}</span>
                  <div
                    role="meter"
                    aria-label={bar.label}
                    aria-valuenow={Number.parseInt(bar.fill, 10)}
                    aria-valuetext={bar.note}
                    className="stat-bar"
                    style={{ "--bar-color": bar.color, "--fill": bar.fill, "--delay": bar.delay } as CSSProperties}
                  >
                    <span />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tilt>
      </div>
    </section>
  )
}
