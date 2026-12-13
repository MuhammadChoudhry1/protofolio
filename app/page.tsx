import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { RoamingCat } from "@/components/rpg/roaming-cat"

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Layers inside: scene backdrops (z-0) → roaming cat (z-10) → section content (z-20) → nav (z-50) */}
      <div className="relative z-10">
        <Navigation />
        <RoamingCat />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </main>
  )
}
