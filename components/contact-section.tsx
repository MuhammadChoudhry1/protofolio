import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { PeekingCat } from "@/components/rpg/peeking-cat"
import { Tilt } from "@/components/rpg/tilt"
import { portfolioContact } from "@/lib/portfolio-contact"

export function ContactSection() {
  return (
    <section id="contact" data-theme="town" className="relative overflow-hidden px-5 pt-24 pb-56 sm:px-8 lg:pt-28 lg:pb-72">
      <SceneBackdrop scene="town" />
      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-11 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
        <div>
          <SectionHeader
            eyebrow="Let's Connect"
            title="Join the Party"
            subtitle="Get in touch about roles, collaborations, or anything I've built."
            align="left"
          />
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`mailto:${portfolioContact.email}`} className="pixel-btn">
              <Mail className="size-4" aria-hidden />
              Email Me
            </a>
            <a href={portfolioContact.linkedIn} target="_blank" rel="noopener noreferrer" className="hero-social" aria-label="LinkedIn">
              <Linkedin className="size-4" aria-hidden />
            </a>
            <a href={portfolioContact.github} target="_blank" rel="noopener noreferrer" className="hero-social" aria-label="GitHub">
              <Github className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <Reveal className="relative">
          <PopHero from="left" line="Let's team up!" className="left-2 top-16" />
          <Tilt max={2.5} className="rpg-panel journal-panel p-4 pt-5 sm:p-6">
            <span className="rpg-tab">Contact details</span>
            <PeekingCat className="right-5" delay={900} />
            <dl className="divide-y divide-gold-dim/40">
              <div className="contact-line">
                <Mail className="size-5 text-gold" aria-hidden />
                <dt>Email</dt>
                <dd><a href={`mailto:${portfolioContact.email}`} className="break-all">{portfolioContact.email}</a></dd>
              </div>
              <div className="contact-line">
                <Phone className="size-5 text-gold" aria-hidden />
                <dt>Phone</dt>
                <dd><a href={`tel:${portfolioContact.phone}`}>{portfolioContact.phoneLabel}</a></dd>
              </div>
              <div className="contact-line">
                <MapPin className="size-5 text-gold" aria-hidden />
                <dt>Location</dt>
                <dd>Belfast, United Kingdom</dd>
              </div>
            </dl>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
