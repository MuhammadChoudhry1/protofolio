import { BookOpen, GraduationCap } from "lucide-react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { Tilt } from "@/components/rpg/tilt"
import { PeekingCat } from "@/components/rpg/peeking-cat"

const education = [
  {
    tab: "University",
    institution: "Ulster University",
    qualification: "BSc (Hons) Computer Science",
    period: "Aug 2022 – Jun 2025",
    Icon: GraduationCap,
  },
  {
    tab: "College",
    institution: "Belfast Metropolitan College",
    qualification: "OCR Level 3 Application Data Practitioner",
    period: "Aug 2020 – Jun 2022",
    Icon: BookOpen,
  },
]

export function AboutSection() {
  return (
    <section id="about" data-theme="meadow" className="relative overflow-hidden px-5 pt-24 pb-48 sm:px-8 lg:pt-28 lg:pb-64">
      <SceneBackdrop scene="meadow" />
      <PopHero from="ground" line="Hi! Welcome to my world!" className="left-[12%] bottom-[50px] md:bottom-[max(66px,6vw)]" />
      <div className="relative z-20 mx-auto grid max-w-6xl items-start gap-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div>
          <SectionHeader eyebrow="About Me" title="Character Status" subtitle="My education and what I build" align="left" />
          <Reveal className="mt-7 border-l-2 border-gold-dim pl-5 sm:mt-9">
            <div className="space-y-4 text-lg leading-relaxed text-parchment/90">
              <p>
                For my final-year project, I built a personal finance app that tracks expenses and estimates future savings.
                I also built a corporate website for Abafoteq and a 3D zombie survival game in Unity.
              </p>
              <p>
                At BT Group, I help customers with billing and connection problems. I investigate faults and failed orders,
                explain the next steps to customers, and work with technical teams to get issues resolved.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7 lg:pt-12">
          {education.map(({ tab, institution, qualification, period, Icon }, index) => (
            <Reveal key={institution} className={`field-card ${index === 0 ? "lg:mr-12" : "lg:ml-12"}`}>
              <Tilt max={2.5} as="article" className="rpg-panel h-full p-5 sm:p-6">
                {index === 0 && <PeekingCat className="right-6" delay={1200} />}
                <div className="relative z-[2] grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <div className="grid size-10 place-items-center border border-gold-dim text-gold">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-pixel text-sm uppercase tracking-wider text-gold">{tab}</p>
                    <h3 className="mt-1 font-pixel text-xl leading-tight text-parchment sm:text-2xl">{institution}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{qualification}</p>
                    <p className="mt-2 font-mono text-xs text-gold">{period}</p>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
