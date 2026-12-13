import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { SceneBackdrop } from "@/components/rpg/scenes"
import { PopHero } from "@/components/rpg/pop-hero"
import { SectionHeader } from "@/components/rpg/section-header"
import { Reveal } from "@/components/rpg/reveal"
import { PeekingCat } from "@/components/rpg/peeking-cat"
import { Tilt } from "@/components/rpg/tilt"
import { portfolioContact } from "@/lib/portfolio-contact"

const choices = [
  { href: `mailto:${portfolioContact.email}`, label: "Email Me", Icon: Mail, external: false },
  { href: portfolioContact.linkedIn, label: "LinkedIn", Icon: Linkedin, external: true },
  { href: portfolioContact.github, label: "GitHub", Icon: Github, external: true },
]

export function ContactSection() {
  return (
    <section id="contact" data-theme="town" className="relative overflow-hidden pt-28 pb-56 md:pb-72 px-4 sm:px-6 lg:px-8">
      <SceneBackdrop scene="town" />
      <div className="container mx-auto relative z-20 max-w-4xl">
        <SectionHeader eyebrow="Let's Connect" title="Join the Party" subtitle="I'd love to hear from you" />

        <Reveal>
          <div className="rpg-panel rpg-panel-bright p-6 sm:p-10">
            <span className="rpg-tab">Muhammad</span>
            <PopHero from="left" line="Let's team up!" className="left-2 top-20" />

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="shrink-0 h-20 w-20 rounded-[4px] border-[3px] border-gold bg-[radial-gradient(circle_at_50%_40%,#2a3170,#0b0e24_70%)] shadow-[inset_0_0_0_2px_#000,4px_4px_0_#000] flex items-center justify-center">
                <img src="/logo.png" alt="" className="h-14 w-14 object-contain" />
              </div>
              <p className="text-lg text-parchment/90 leading-relaxed text-center sm:text-left">
                {
                  "I'm always interested in hearing about new opportunities, collaborations, or just chatting about technology. Feel free to reach out!"
                }
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
              <div className="slot !justify-start gap-3 !p-4 text-left">
                <Mail className="h-5 w-5 text-gold shrink-0" />
                <div className="min-w-0">
                  <p className="font-pixel text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                  <div>
                    <a
                      href={`mailto:${portfolioContact.email}`}
                      className="text-parchment hover:text-gold transition-colors break-all"
                    >
                      {portfolioContact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="slot !justify-start gap-3 !p-4 text-left">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <div>
                  <p className="font-pixel text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                  <div>
                    <a href={`tel:${portfolioContact.phone}`} className="text-parchment hover:text-gold transition-colors">
                      {portfolioContact.phoneLabel}
                    </a>
                  </div>
                </div>
              </div>

              <div className="slot !justify-start gap-3 !p-4 text-left sm:col-span-2">
                <MapPin className="h-5 w-5 text-gold shrink-0" />
                <div>
                  <p className="font-pixel text-xs uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="text-parchment">Belfast, United Kingdom</p>
                </div>
              </div>
            </div>

            <Tilt max={6} className="rpg-panel p-5 sm:p-6 max-w-sm mx-auto">
              <PeekingCat className="right-6" delay={900} />
              <p className="font-pixel text-center text-gold mb-4">Send a party invite?</p>
              <ul className="flex flex-col gap-3">
                {choices.map(({ href, label, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="menu-item font-pixel text-lg text-parchment hover:text-gold flex items-center gap-3 transition-colors"
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
