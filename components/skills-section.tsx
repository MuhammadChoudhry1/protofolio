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
    <section id="skills" data-theme="snow" className="relative overflow-hidden pt-28 pb-56 md:pb-72 px-4 sm:px-6 lg:px-8">
      <SceneBackdrop scene="snow" />
      <PopHero from="ground" scarf line="Brr! Pick a skill!" className="right-[14%] bottom-[22px] md:bottom-[max(30px,2.6vw)]" />
      <div className="container mx-auto relative z-20 max-w-4xl">
        <SectionHeader eyebrow="Skills & Technologies" title="Inventory" subtitle="My technical toolkit" />

        <Reveal>
          <Tilt max={2.5} className="rpg-panel p-5 sm:p-8 pt-8">
            <span className="rpg-tab">Bag</span>
            <PeekingCat className="right-8" delay={3200} />

            <div
              role="tablist"
              aria-label="Skill bags"
              className="relative z-[2] grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"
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
                  className="menu-choice !justify-center !gap-2 !px-2 font-pixel text-sm"
                  style={i === selected ? ({ borderColor: bagColor, "--gold": bagColor } as CSSProperties) : undefined}
                >
                  <BagIcon className="h-4 w-4 shrink-0" style={{ color: bagColor }} aria-hidden />
                  <span className="leading-tight text-center" style={{ color: i === selected ? bagColor : undefined }}>
                    {bag}
                  </span>
                  <span className="text-xs text-muted-foreground">{bagSkills.length}</span>
                </button>
              ))}
            </div>

            <div role="tabpanel" id="bag-panel" aria-labelledby={`bag-tab-${selected}`} className="relative z-[2]">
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
