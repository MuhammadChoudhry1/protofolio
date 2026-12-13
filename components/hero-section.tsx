import type { CSSProperties } from "react"
import { FileDown, Github, Linkedin, Mail } from "lucide-react"
import { Typewriter } from "@/components/rpg/typewriter"
import { PanelCat } from "@/components/rpg/panel-cat"
import { Tilt } from "@/components/rpg/tilt"
import { portfolioContact } from "@/lib/portfolio-contact"

const attributes = [
  { label: "Home", value: "Belfast, UK" },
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
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <div className="container mx-auto relative z-20 max-w-5xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <p className="font-pixel text-center text-sm tracking-[0.35em] text-gold/80 uppercase">— Player 1 —</p>

        <Tilt max={2.5} className="rpg-panel rpg-panel-bright p-6 sm:p-10">
          <span className="rpg-tab">Character</span>
          <PanelCat className="right-8 sm:right-12" facing={-1} />

          <div className="grid gap-8 md:grid-cols-[auto_1fr] items-center">
            <div className="mx-auto flex flex-col items-center gap-3">
              <div className="relative h-40 w-40 sm:h-44 sm:w-44 rounded-[6px] border-[3px] border-gold bg-[radial-gradient(circle_at_50%_40%,#2a3170,#0b0e24_70%)] shadow-[inset_0_0_0_3px_#000,6px_6px_0_#000] flex items-center justify-center">
                <img src="/logo.png" alt="" className="h-32 w-32 object-contain [image-rendering:auto]" />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 font-pixel text-xs bg-gold text-ink px-2 py-0.5 border-2 border-black rounded-[3px] whitespace-nowrap">
                  Lv. Graduate
                </span>
              </div>
            </div>

            <div className="space-y-5 text-center md:text-left">
              <h1 className="font-pixel text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-parchment [text-shadow:5px_5px_0_#000]">
                Muhammad <span className="text-gold">Choudhry</span>
              </h1>
              <p className="text-xl sm:text-2xl text-parchment/90">
                <span className="font-pixel text-gold/80 mr-2">Class:</span>Computer Science Graduate
              </p>

              <dl className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm">
                {attributes.map((attr) => (
                  <div key={attr.label} className="flex items-center gap-2">
                    <dt className="font-pixel text-muted-foreground">{attr.label}</dt>
                    <dd className="text-parchment flex items-center gap-1.5">
                      {attr.live && <span className="inline-block h-2 w-2 bg-xp rounded-[1px] blink" aria-hidden />}
                      {attr.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-2.5 max-w-md mx-auto md:mx-0">
                {bars.map((bar) => (
                  <div key={bar.label} className="grid grid-cols-[2rem_1fr] items-start gap-3">
                    <span className="font-pixel text-sm leading-[14px]" style={{ color: bar.color }}>
                      {bar.label}
                    </span>
                    <div>
                      <div
                        className="stat-bar"
                        style={{ "--bar-color": bar.color, "--fill": bar.fill, "--delay": bar.delay } as CSSProperties}
                      >
                        <span />
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-1 text-left">{bar.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Tilt>

        <Tilt max={2} className="rpg-panel p-6 sm:p-8">
          <span className="rpg-tab">Muhammad</span>
          <Typewriter
            className="text-lg sm:text-xl leading-relaxed text-parchment/90"
            text="I'm a computer science graduate in Belfast. I build web and mobile apps, work with data, and make games in Unity."
          />
        </Tilt>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4 pt-2">
          <a href="#about" className="pixel-btn">
            <span className="blink">▶</span> Press Start
          </a>
          <a href="#contact" className="pixel-btn pixel-btn-ghost">
            Contact
          </a>
          <a href="/muhammad-choudhry-cv.pdf" download className="pixel-btn pixel-btn-ghost">
            <FileDown className="h-5 w-5" aria-hidden />
            Download CV
          </a>
          <div className="flex items-center gap-3 sm:ml-4">
            {socials.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="slot !min-h-0 h-12 w-12 !p-0 text-parchment hover:text-gold"
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
