"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { AlertTriangle, ExternalLink, Github, Trophy } from "lucide-react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { PeekingCat } from "@/components/rpg/peeking-cat"
import { Tilt } from "@/components/rpg/tilt"

const projects = [
  {
    title: "Personal Finance Application",
    description:
      "Full-stack finance app with expense tracking and savings analytics. Integrated a machine learning model to predict savings outcomes and implemented Power BI dashboards for data visualization.",
    technologies: ["Python", "Machine Learning", "SQL", "React Native", "Docker", "Power BI"],
    github: "https://github.com/MuhammadChoudhry1/financeApp",
    image: "/image.png",
  },
  {
    title: "Color Palette Generator",
    description:
      "Advanced color palette generator with glassmorphism design, built entirely with Python's standard library. Features HSV-based color scheme generation, interactive swatches with clipboard integration, custom gradients, and animated notifications. Generates complementary, analogous, triadic, split complementary, and monochromatic color schemes with real-time preview.",
    technologies: ["Python", "Tkinter", "Colorsys", "HSV Color Manipulation", "GUI Design"],
    github: "https://github.com/MuhammadChoudhry1/colour-palette-generator",
    image: "/Screenshot 2026-01-15 085222.png",
  },
  {
    title: "Abafoteq Corporate Website",
    description:
      "Modern, responsive corporate website for Abafoteq Ltd to showcase services, projects, and company profile. Optimized for performance, usability, and cross-device compatibility.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    link: "https://abafoteq.com/",
    note: "This website has since been taken down by its owner, so the live link may not load.",
    image: "/Screenshot 2026-01-15 011041.png",
  },
  {
    title: "Professional Portfolio Website",
    description:
      "Modern, responsive portfolio website built with Next.js and TypeScript. Features smooth animations, dark mode support, and optimized performance. Showcases projects, skills, and professional experience with an elegant, accessible design.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel"],
    github: "https://github.com/MuhammadChoudhry1/protofolio",
    image: "/Screenshot 2026-01-15 012325.png",
  },
]

const n = projects.length

// Where a card sits relative to the one on stage: 0 centre, ±1 either side, anything else tucked away behind
const offsetOf = (index: number, active: number) => {
  const raw = (index - active + n) % n
  return raw > n / 2 ? raw - n : raw
}

export function ProjectsSection() {
  const [active, setActive] = useState(0)
  const swipeStart = useRef<number | null>(null)

  const go = (i: number) => setActive((i + n) % n)

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(active + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(active - 1)
    }
  }

  // Swipe left/right on touch screens
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return
    const dx = e.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1))
  }

  return (
    <section id="projects" data-theme="desert" className="relative overflow-hidden pt-28 pb-56 md:pb-72 px-4 sm:px-6 lg:px-8">
      <SceneBackdrop scene="desert" />
      <div className="container mx-auto relative z-20 max-w-6xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Achievements Unlocked"
          subtitle="A showcase of my technical work and professional contributions"
        />

        <Reveal>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects"
            onKeyDown={onKeyDown}
            className="relative pt-10"
          >
            {/* The adventurer hides behind the card on stage */}
            <div className="absolute inset-x-0 top-10 mx-auto w-full max-w-2xl">
              <PopHero from="up" line="Check out my loot!" className="right-12" />
            </div>

            <div className="stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipeStart.current = null)}>
              {projects.map((project, index) => {
                const offset = offsetOf(index, active)
                const onStage = offset === 0
                return (
                  <div
                    key={project.title}
                    className="stage-slide"
                    data-offset={offset}
                    data-cat-skip={onStage ? undefined : ""}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${n}: ${project.title}`}
                    aria-hidden={!onStage}
                  >
                    <Tilt as="article" max={onStage ? 4 : 0} className="rpg-panel rpg-panel-bright h-full flex flex-col group">
                      <span className="rpg-tab flex items-center gap-1.5 z-[3]">
                        <Trophy className="h-3.5 w-3.5" aria-hidden />
                        Unlocked
                      </span>
                      {index === 1 && onStage && <PeekingCat className="right-8" delay={1200} />}
                      <div inert={!onStage} className="relative z-[2] flex flex-1 flex-col">
                        <div className="m-4 mb-0 mt-6 overflow-hidden rounded-[4px] border-[3px] border-black shadow-[0_0_0_2px_var(--gold-dim)] bg-[#0b0e24]">
                          <img
                            src={project.image}
                            alt={project.title}
                            draggable={false}
                            className="w-full h-52 sm:h-64 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-5 sm:p-7 flex flex-col flex-1">
                          <h3 className="font-pixel text-2xl sm:text-3xl mb-3 text-parchment">{project.title}</h3>
                          <p className="text-muted-foreground mb-5 leading-relaxed text-sm sm:text-base">{project.description}</p>
                          <div className="flex flex-wrap items-center gap-2 mb-6">
                            <span className="font-pixel text-xs uppercase tracking-wider text-gold/80 mr-1">Items used</span>
                            {project.technologies.map((tech) => (
                              <span key={tech} className="chip">
                                {tech}
                              </span>
                            ))}
                          </div>
                          {"note" in project && project.note && (
                            <p className="mt-auto mb-4 flex items-start gap-2 rounded-[4px] border-2 border-dashed border-hp/60 bg-hp/10 px-3 py-2 text-sm text-parchment/90">
                              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-hp" aria-hidden />
                              {project.note}
                            </p>
                          )}
                          <div className={`flex flex-wrap gap-3 ${"note" in project && project.note ? "" : "mt-auto"}`}>
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pixel-btn pixel-btn-ghost !text-sm !px-4 !py-2"
                              >
                                <Github className="w-4 h-4" />
                                View Code
                              </a>
                            )}
                            {project.link && (
                              <a href={project.link} target="_blank" rel="noopener noreferrer" className="pixel-btn !text-sm !px-4 !py-2">
                                <ExternalLink className="w-4 h-4" />
                                Live Site
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </Tilt>
                    {/* Clicking a card at the side brings it to the centre */}
                    {Math.abs(offset) === 1 && (
                      <button
                        type="button"
                        tabIndex={-1}
                        aria-hidden
                        onClick={() => go(index)}
                        className="absolute inset-0 z-10 cursor-pointer rounded-md"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => go(active - 1)}
                className="pixel-btn pixel-btn-ghost !px-3 !py-2"
                aria-label="Previous project"
              >
                ◀<span className="hidden sm:inline"> Prev</span>
              </button>
              <div className="flex items-center gap-2.5">
                {projects.map((project, index) => (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => go(index)}
                    aria-label={`Show ${project.title}`}
                    aria-current={index === active}
                    className={`h-4 w-4 rounded-[2px] border-2 border-black shadow-[2px_2px_0_#000] transition-[background-color,transform] ${
                      index === active ? "bg-gold scale-125" : "bg-gold-dim/50 hover:bg-gold/70"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(active + 1)}
                className="pixel-btn pixel-btn-ghost !px-3 !py-2"
                aria-label="Next project"
              >
                <span className="hidden sm:inline">Next </span>▶
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {`Project ${active + 1} of ${n}: ${projects[active].title}`}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
