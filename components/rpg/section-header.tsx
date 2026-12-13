export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  eyebrow: string
  title: string
  subtitle: string
  align?: "left" | "right" | "center"
  className?: string
}) {
  const text = align === "left" ? "text-left" : align === "right" ? "text-left md:text-right" : "text-center"
  return (
    <div className={`${text} ${className}`}>
      <p className="font-pixel text-sm sm:text-base uppercase tracking-[0.19em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 font-pixel text-4xl leading-none text-parchment [text-shadow:3px_3px_0_var(--ink)] sm:text-5xl lg:text-6xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{subtitle}</p>
    </div>
  )
}
