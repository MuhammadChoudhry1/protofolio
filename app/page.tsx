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
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgb(78_168_255/0.12),transparent_60%),radial-gradient(ellipse_at_bottom,rgb(180_140_255/0.1),transparent_55%)]"
      />
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(0_0_0/0.55))]"
      />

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
