"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#about", label: "Status" },
  { href: "#experience", label: "Quest Log" },
  { href: "#projects", label: "Achievements" },
  { href: "#skills", label: "Inventory" },
  { href: "#contact", label: "Join Party" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Point the menu cursor at whichever section is on screen
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = `#${entry.target.id}`
          if (entry.isIntersecting) setActive(id)
          else setActive((current) => (current === id ? "" : current))
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pb-2 transition-colors duration-300 ${isScrolled ? "bg-gradient-to-b from-ink via-ink/90 to-transparent" : ""}`}>
      <div
        className={`container mx-auto px-4 sm:px-6 transition-all duration-300 ${
          isScrolled ? "rpg-panel" : "border-[3px] border-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-14">
          <a href="#" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="Logo" className="h-9 w-auto" />
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className="menu-item font-pixel text-base text-parchment/80 hover:text-gold aria-[current=true]:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden pixel-btn pixel-btn-ghost !p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="rpg-panel p-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className="menu-item font-pixel text-lg text-parchment/85 hover:text-gold aria-[current=true]:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
