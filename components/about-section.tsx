import { GraduationCap, Code } from "lucide-react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { Tilt } from "@/components/rpg/tilt"
import { PeekingCat } from "@/components/rpg/peeking-cat"

const traits = [
  {
    tab: "Origin",
    title: "Education",
    Icon: GraduationCap,
    color: "var(--mp)",
    text: "BSc Computer Science from Ulster University with strong foundations in programming and data analysis",
  },
  {
    tab: "Class",
    title: "Development",
    Icon: Code,
    color: "var(--epic)",
    text: "Strong programming experience with Java, Python, SQL, and modern web technologies gained through academic studies",
  },
]

export function AboutSection() {
  return (
    <section id="about" data-theme="meadow" className="relative overflow-hidden pt-28 pb-56 md:pb-72 px-4 sm:px-6 lg:px-8">
      <SceneBackdrop scene="meadow" />
      <PopHero from="ground" line="Hi! Welcome to my world!" className="left-[12%] bottom-[50px] md:bottom-[max(66px,6vw)]" />
      <div className="container mx-auto relative z-20 max-w-6xl">
        <SectionHeader eyebrow="About Me" title="Character Status" subtitle="Get to know me better" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {traits.map(({ tab, title, Icon, color, text }) => (
            <Reveal key={title}>
              <Tilt max={7} className="rpg-panel p-8 h-full group">
                <span className="rpg-tab">{tab}</span>
                <div
                  className="w-14 h-14 rounded-[4px] border-2 flex items-center justify-center mb-4 bg-[#0b0e24] shadow-[inset_0_-4px_0_rgb(0_0_0/0.45)] group-hover:-translate-y-0.5 transition-transform"
                  style={{ borderColor: color }}
                >
                  <Icon className="h-7 w-7" style={{ color }} />
                </div>
                <h3 className="font-pixel text-2xl mb-3 text-parchment">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{text}</p>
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
                I'm a recent Computer Science graduate passionate about software development, data analysis, and full-stack
                web applications. Through my academic career at Ulster University and Belfast Metropolitan College, I bring a strong foundation in
                Java, Python, SQL, and web technologies to every project.
              </p>
              <p>
                Throughout my academic career at Ulster University and Belfast Metropolitan College, I've developed
                comprehensive skills in building real-world applications. From personal finance apps with machine learning
                to corporate websites and full-stack systems using Laravel, Angular, and React Native, I enjoy tackling
                diverse technical challenges.
              </p>
              <p>
                Known for effective communication, teamwork, and problem-solving skills gained through academic projects and
                professional experience in customer service roles at BT Group and Amazon. I'm always eager to learn new
                technologies and collaborate on impactful projects.
              </p>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
