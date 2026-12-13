"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { SectionHeader } from "@/components/rpg/section-header"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { Reveal } from "@/components/rpg/reveal"
import { Tilt } from "@/components/rpg/tilt"

const experiences = [
  {
    role: "Customer Service Advisor",
    company: "BT Group",
    period: "Aug 2025 – Present",
    location: "Belfast",
    highlights: [
      {
        title: "Billing Department",
        points: [
          "Raised first contact resolution from 60% to 85% by resolving complex customer enquiries.",
          "Handled billing, account and bereavement enquiries, using Cloud 9 and Back Office to track cases.",
        ],
      },
      {
        title: "Connections Department",
        points: [
          "Troubleshoot broadband, landline and Digital Voice faults, and support BT, EE and New IT systems.",
          "Investigate failed orders and system errors, and work with technical teams, Openreach and suppliers to resolve faults and track escalations.",
        ],
      },
    ],
    technologies: ["Cloud 9", "Back Office", "Fault Diagnosis", "Escalations"],
  },
  {
    role: "Customer Service Advisor",
    company: "Firstsource Solutions Ltd",
    period: "Jun 2022 – Oct 2022",
    location: "Belfast",
    highlights: [
      {
        title: "Customer Accounts",
        points: [
          "Negotiated tailored payment plans and resolved complex account enquiries.",
          "Supported debt recovery and account maintenance while handling sensitive customer data in line with GDPR.",
        ],
      },
    ],
    technologies: ["Payment Plans", "Account Management", "Data Protection"],
  },
]

function StatusIcon({ active, small = false }: { active: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={`shrink-0 flex items-center justify-center rounded-[4px] border-[3px] border-black font-pixel shadow-[2px_2px_0_#000] ${
        small ? "h-8 w-8 text-base" : "h-10 w-10 text-lg"
      } ${active ? "bg-gold text-ink" : "bg-xp text-ink"}`}
    >
      {active ? "!" : "✔"}
    </span>
  )
}

export function ExperienceSection() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const panel = useRef<HTMLDivElement>(null)
  const exp = experiences[selected]
  const active = exp.period.includes("Present")
  const last = experiences.length - 1

  const choose = (i: number, focus = false) => {
    const next = (i + experiences.length) % experiences.length
    setSelected(next)
    if (focus) tabs.current[next]?.focus()
  }

  // On phones the details sit below the list, so bring them into view when a quest is tapped
  const pick = (i: number) => {
    choose(i)
    const el = panel.current
    if (!el || window.innerWidth >= 768) return
    const r = el.getBoundingClientRect()
    if (r.top < 90 || r.top > window.innerHeight * 0.5) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      window.scrollBy({ top: r.top - 100, behavior: smooth ? "smooth" : "auto" })
    }
  }

  // Up/down (or left/right) moves through the quest list, like a game menu
  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (e.key in keys) {
      e.preventDefault()
      choose(selected + keys[e.key], true)
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault()
      choose(e.key === "Home" ? 0 : last, true)
    }
  }

  return (
    <section id="experience" data-theme="forest" className="relative overflow-hidden px-5 pt-24 pb-48 sm:px-8 lg:pt-28 lg:pb-56">
      <SceneBackdrop scene="forest" />
      <div className="container mx-auto relative z-20 max-w-6xl">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="grid gap-8">
            <SectionHeader eyebrow="Experience" title="Quest Log" subtitle="My work at BT Group and Firstsource." align="left" />
          <Reveal>
            <Tilt max={3} className="rpg-panel p-4 sm:p-5 pt-7 sm:pt-8">
              <span className="rpg-tab">Quests</span>
              <div role="tablist" aria-label="Quests" aria-orientation="vertical" className="relative z-[2] flex flex-col gap-2" onKeyDown={onKeyDown}>
                {experiences.map((quest, i) => {
                  const isActive = quest.period.includes("Present")
                  const isSelected = i === selected
                  return (
                    <button
                      key={i}
                      ref={(el) => {
                        tabs.current[i] = el
                      }}
                      type="button"
                      role="tab"
                      id={`quest-tab-${i}`}
                      aria-selected={isSelected}
                      aria-controls="quest-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => pick(i)}
                      className="menu-choice"
                    >
                      <StatusIcon active={isActive} small />
                      <span className="min-w-0 flex-1">
                        <span className="block font-pixel text-base sm:text-lg leading-tight text-parchment">{quest.role}</span>
                        <span className="block text-sm text-muted-foreground truncate">{quest.company}</span>
                        <span className="block font-mono text-xs text-gold/80 mt-0.5">{quest.period}</span>
                      </span>
                      <span aria-hidden className={`font-pixel text-gold transition-opacity ${isSelected ? "opacity-100 blink" : "opacity-0"}`}>
                        ▶
                      </span>
                    </button>
                  )
                })}
              </div>
            </Tilt>
          </Reveal>
          </div>

          <div ref={panel} className="md:mt-8">
          <Reveal className="relative">
            <PopHero from="right" line="A new quest awaits!" className="right-2 top-10" />
            <Tilt
              max={4}
              data-cat-sides="top right"
              className={`rpg-panel journal-panel p-5 sm:p-8 ${active ? "rpg-panel-bright" : ""}`}
              role="tabpanel"
              id="quest-panel"
              aria-labelledby={`quest-tab-${selected}`}
            >
              <span className={`rpg-tab ${active ? "" : "!text-xp !border-xp"}`}>
                {active ? "Active Quest" : "Quest Complete"}
              </span>
              <div key={selected} className="swap-in relative z-[2]">
                <div className="flex items-start gap-4 mb-4 mt-1">
                  <StatusIcon active={active} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-pixel text-xl sm:text-2xl text-parchment">{exp.role}</h3>
                    <p className="text-muted-foreground">
                      {exp.company} • {exp.location}
                    </p>
                    <p className="font-mono text-sm text-gold/90 mt-1">{exp.period}</p>
                  </div>
                </div>
                <div className="mb-5 space-y-4">
                  {exp.highlights.map(({ title, points }) => (
                    <div key={title}>
                      <h4 className="font-pixel text-lg text-parchment">{title}</h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground">
                        {points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-pixel text-xs uppercase tracking-wider text-gold/80 mr-1">Rewards</span>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-[2] mt-7 pt-5 border-t-2 border-dashed border-gold-dim/40 flex items-center justify-between gap-3">
                <button type="button" onClick={() => choose(selected - 1)} className="pixel-btn pixel-btn-ghost !text-sm !px-3 !py-1.5">
                  ◀ Prev
                </button>
                <span className="font-pixel text-sm text-muted-foreground" aria-live="polite">
                  Quest {selected + 1} / {experiences.length}
                </span>
                <button type="button" onClick={() => choose(selected + 1)} className="pixel-btn pixel-btn-ghost !text-sm !px-3 !py-1.5">
                  Next ▶
                </button>
              </div>
            </Tilt>
          </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
