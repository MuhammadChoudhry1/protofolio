"use client"

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { BookOpen, Sword, Wrench, Sparkles } from "lucide-react"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { PeekingCat } from "@/components/rpg/peeking-cat"
import { Tilt } from "@/components/rpg/tilt"

const skillCategories = [
  {
    category: "Languages",
    bag: "Spellbook",
    Icon: BookOpen,
    color: "var(--gold)",
    skills: ["Java", "Python", "C#", "SQL", "JavaScript", "PHP", "HTML/CSS"],
  },
  {
    category: "Frameworks & Libraries",
    bag: "Equipment",
    Icon: Sword,
    color: "var(--epic)",
    skills: ["Laravel", "Angular", "React Native", "Unity"],
  },
  {
    category: "Tools & Technologies",
    bag: "Toolbelt",
    Icon: Wrench,
    color: "var(--mp)",
    skills: ["Git", "Azure", "Docker", "Power BI"],
  },
  {
    category: "Professional Skills",
    bag: "Passive Abilities",
    Icon: Sparkles,
    color: "var(--xp)",
    skills: ["Problem-Solving", "Teamwork", "Communication", "Time Management", "Active Listening"],
  },
]

// Every bag shows the same number of slots, so switching tabs never changes the box's height
const SLOTS = Math.ceil(Math.max(...skillCategories.map((c) => c.skills.length)) / 4) * 4

export function SkillsSection() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const { category, Icon, color, skills } = skillCategories[selected]

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    const next = (selected + keys[e.key] + skillCategories.length) % skillCategories.length
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="skills" data-theme="snow" className="relative overflow-hidden px-5 pt-24 pb-48 sm:px-8 lg:pt-28 lg:pb-60">
      <SceneBackdrop scene="snow" />
      <PopHero from="ground" scarf line="Brr! Pick a skill!" className="right-[14%] bottom-[22px] md:bottom-[max(30px,2.6vw)]" />
      <div className="relative z-20 mx-auto max-w-6xl">
        <SectionHeader eyebrow="Skills & Technologies" title="Inventory" subtitle="Open a bag to browse the tools I use." align="right" className="mb-14 md:mb-9" />

        <Reveal>
          <Tilt max={2.5} className="rpg-panel inventory-board grid md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
            <span className="rpg-tab">Bag</span>
            <PeekingCat className="right-6 md:right-auto md:left-[13rem]" delay={3200} />

            <div
              role="tablist"
              aria-label="Skill bags"
              className="relative z-[2] grid grid-cols-2 content-start gap-2 border-b border-gold-dim/40 bg-ink/25 p-3 pt-5 md:grid-cols-1 md:border-r md:border-b-0 md:p-4 md:pt-6"
              onKeyDown={onKeyDown}
            >
              {skillCategories.map(({ bag, Icon: BagIcon, color: bagColor, skills: bagSkills }, i) => (
                <button
                  key={bag}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`bag-tab-${i}`}
                  aria-selected={i === selected}
                  aria-controls="bag-panel"
                  tabIndex={i === selected ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className="menu-choice !gap-2 !px-2 font-pixel text-sm"
                  style={i === selected ? ({ borderColor: bagColor, "--gold": bagColor } as CSSProperties) : undefined}
                >
                  <BagIcon className="h-4 w-4 shrink-0" style={{ color: bagColor }} aria-hidden />
                  <span className="leading-tight" style={{ color: i === selected ? bagColor : undefined }}>
                    {bag}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">{bagSkills.length}</span>
                </button>
              ))}
            </div>

            <div role="tabpanel" id="bag-panel" aria-labelledby={`bag-tab-${selected}`} className="relative z-[2] min-w-0 p-4 sm:p-6 md:p-8">
              <div key={selected} className="swap-in">
                <h3 className="font-pixel text-xl mb-5 flex items-center gap-2 text-parchment">
                  <Icon className="h-5 w-5" style={{ color }} aria-hidden />
                  {category}
                  <span className="ml-auto font-pixel text-xs text-muted-foreground">
                    {skills.length} / {SLOTS} slots
                  </span>
                </h3>
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {skills.map((skill, i) => (
                    <li
                      key={skill}
                      className="slot swap-in cursor-default"
                      style={{ "--slot-color": color, animationDelay: `${i * 45}ms` } as CSSProperties}
                    >
                      {skill}
                    </li>
                  ))}
                  {Array.from({ length: SLOTS - skills.length }, (_, i) => (
                    <li key={`empty-${i}`} aria-hidden className="slot-empty" />
                  ))}
                </ul>
              </div>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
