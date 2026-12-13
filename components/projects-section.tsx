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
      "For my final-year project, I built an app that tracks expenses automatically and uses past spending to predict future savings. I made interactive Power BI dashboards to show spending patterns and financial trends.",
    technologies: ["Python", "Machine Learning", "SQL", "React Native", "Docker", "Power BI"],
    github: "https://github.com/MuhammadChoudhry1/financeApp",
    image: "/projects/finance.png",
    imageAlt: "FinanceApp's current dashboard with sample transactions and spending charts",
  },
  {
    title: "Colour Palette Generator",
    description:
      "A Python desktop app that builds palettes from a colour you choose. The updated Colour Studio shows how each palette looks in typography, buttons, and charts, with light and dark previews.",
    technologies: ["Python", "Tkinter", "HSL/HSV"],
    github: "https://github.com/MuhammadChoudhry1/colour-palette-generator",
    image: "/projects/palette.png",
    imageAlt: "Colour Studio showing a triadic palette and its live preview",
  },
  {
    title: "Abafoteq Corporate Website",
    description:
      "I built a responsive website for Abafoteq Ltd to show its services and projects. I designed the layout around the company's branding and optimised it to work across devices.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://abafoteq.com/",
    note: "Archived screenshot. The website was taken down by its owner.",
    image: "/Screenshot 2026-01-15 011041.png",
    imageAlt: "Archived screenshot of the Abafoteq homepage",
  },
  {
    title: "Dead City: Mutant Zombies",
    description:
      "A 3D zombie survival game with NavMesh-driven enemies, waves, a HUD and saved progress. I built a C# map generator for the Unity Editor and used Python in Blender to create low-poly assets for the game.",
    technologies: ["Unity 6", "C#", "Blender", "Python"],
    image: "/projects/dead-city.png",
    imageAlt: "Gameplay from the Dead City map showing the street and survival HUD",
  },
  {
    title: "Professional Portfolio Website",
    description:
      "Modern, responsive portfolio website built with Next.js and TypeScript. Features smooth animations, dark mode support, and optimized performance. Showcases projects, skills, and professional experience with an elegant, accessible design.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel"],
    github: "https://github.com/MuhammadChoudhry1/protofolio",
    image: "/projects/portfolio.png",
    imageAlt: "The current pixel-art portfolio homepage with its harbour scene and character card",
  },
]

const n = projects.length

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

  const project = projects[active]

  return (
    <section id="projects" data-theme="desert" className="relative overflow-hidden px-5 pt-24 pb-52 sm:px-8 lg:pt-28 lg:pb-64">
      <SceneBackdrop scene="desert" />
      <div className="relative z-20 mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Achievements Unlocked"
          subtitle="Websites, apps, and games I've built."
          align="left"
          className="mb-9"
        />

        <Reveal>
          <div role="region" aria-roledescription="carousel" aria-label="Projects" onKeyDown={onKeyDown}>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]">
              <div className="flex gap-2 overflow-x-auto p-1 pb-3 lg:flex-col lg:overflow-visible lg:p-0" role="group" aria-label="Choose a project">
                {projects.map(({ title }, index) => (
                  <button
                    key={title}
                    type="button"
                    aria-label={`Show ${title}`}
                    aria-current={index === active}
                    onClick={() => go(index)}
                    className="project-select"
                  >
                    {title}
                  </button>
                ))}
              </div>

              <div className="relative">
                <div className="absolute inset-x-0 top-0">
                  <PopHero from="up" line="Check out my loot!" className="right-12" />
                </div>
                <div className="stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipeStart.current = null)}>
                  <div
                    className="w-full"
                    data-offset="0"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${active + 1} of ${n}: ${project.title}`}
                  >
                    <Tilt as="article" max={2.5} className="rpg-panel journal-panel">
                      <span className="rpg-tab z-[3] flex items-center gap-1.5">
                        <Trophy className="size-3.5" aria-hidden />
                        Unlocked
                      </span>
                      {active === 1 && <PeekingCat className="right-8" delay={1200} />}
                      <div key={project.title} className="swap-in relative z-[2] grid min-w-0 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                        <div className="m-3 mt-4 grid min-h-48 place-items-center border border-gold-dim/50 bg-ink sm:m-4 sm:min-h-56 md:m-5">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            draggable={false}
                            className="max-h-72 w-full select-none object-contain"
                          />
                        </div>
                        <div className="flex min-w-0 flex-col p-4 pt-1 sm:p-5 md:p-6 md:pl-1">
                          <h3 className="font-pixel text-2xl leading-tight text-parchment lg:text-3xl">{project.title}</h3>
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                          <ul className="my-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                            {project.technologies.map((tech) => <li key={tech} className="chip">{tech}</li>)}
                          </ul>
                          {project.note && (
                            <p className="mb-4 flex items-start gap-2 border-l-2 border-hp/70 bg-hp/10 px-3 py-2 text-sm text-parchment/90">
                              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-hp" aria-hidden />
                              {project.note}
                            </p>
                          )}
                          <div className="mt-auto flex flex-wrap gap-3">
                            {project.github && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="pixel-btn pixel-btn-ghost !px-4 !py-2 !text-sm">
                                <Github className="size-4" aria-hidden />
                                View Code
                              </a>
                            )}
                            {project.link && (
                              <a href={project.link} target="_blank" rel="noopener noreferrer" className="pixel-btn !px-4 !py-2 !text-sm">
                                <ExternalLink className="size-4" aria-hidden />
                                Live Site
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </Tilt>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="font-pixel text-sm text-parchment" aria-live="polite">
                    <span className="sr-only">Project </span>
                    {active + 1} / {n}
                    <span className="sr-only">: {project.title}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => go(active - 1)} className="pixel-btn pixel-btn-ghost !px-3 !py-2" aria-label="Previous project">
                      ◀ Prev
                    </button>
                    <button type="button" onClick={() => go(active + 1)} className="pixel-btn pixel-btn-ghost !px-3 !py-2" aria-label="Next project">
                      Next ▶
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
