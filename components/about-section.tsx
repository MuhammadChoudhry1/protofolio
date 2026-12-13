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
    color: "var(--mp)",
  },
  {
    tab: "College",
    institution: "Belfast Metropolitan College",
    qualification: "OCR Level 3 Application Data Practitioner",
    period: "Aug 2020 – Jun 2022",
    Icon: BookOpen,
    color: "var(--epic)",
  },
]

export function AboutSection() {
  return (
    <section id="about" data-theme="meadow" className="relative overflow-hidden pt-28 pb-56 md:pb-72 px-4 sm:px-6 lg:px-8">
      <SceneBackdrop scene="meadow" />
      <PopHero from="ground" line="Hi! Welcome to my world!" className="left-[12%] bottom-[50px] md:bottom-[max(66px,6vw)]" />
      <div className="container mx-auto relative z-20 max-w-6xl">
        <SectionHeader eyebrow="About Me" title="Character Status" subtitle="My education and what I build" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {education.map(({ tab, institution, qualification, period, Icon, color }) => (
            <Reveal key={institution}>
              <Tilt max={7} className="rpg-panel p-8 h-full group">
                <span className="rpg-tab">{tab}</span>
                <div
                  className="w-14 h-14 rounded-[4px] border-2 flex items-center justify-center mb-4 bg-[#0b0e24] shadow-[inset_0_-4px_0_rgb(0_0_0/0.45)] group-hover:-translate-y-0.5 transition-transform"
                  style={{ borderColor: color }}
                >
                  <Icon className="h-7 w-7" style={{ color }} aria-hidden />
                </div>
                <h3 className="font-pixel text-2xl mb-3 text-parchment">{institution}</h3>
                <p className="text-muted-foreground leading-relaxed">{qualification}</p>
                <p className="mt-2 font-mono text-sm text-gold/90">{period}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Tilt max={1.5} className="rpg-panel p-8 sm:p-10">
            <span className="rpg-tab">Backstory</span>
            <PeekingCat className="right-10" />
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground max-w-4xl">
              <p>
                For my final-year project, I built a personal finance app that tracks expenses and estimates future savings.
                I also built a corporate website for Abafoteq and a 3D zombie survival game in Unity.
              </p>
              <p>
                At BT Group, I help customers with billing and connection problems. I investigate faults and failed orders,
                explain the next steps to customers, and work with technical teams to get issues resolved.
              </p>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
