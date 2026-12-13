export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string
  title: string
  subtitle: string
  align?: "left" | "right" | "center"
}) {
  const text = align === "left" ? "md:text-left" : align === "right" ? "md:text-right" : ""
  const line = align === "left" ? "md:justify-start" : align === "right" ? "md:justify-end" : ""
  return (
    <div className={`text-center mb-14 ${text}`}>
      <p className="font-pixel text-sm sm:text-base uppercase tracking-[0.19em] text-gold">{eyebrow}</p>
      <h2 className="font-pixel text-4xl sm:text-5xl text-parchment mt-2 [text-shadow:3px_3px_0_var(--ink)]">{title}</h2>
      <div aria-hidden className={`flex items-center justify-center gap-2 mt-4 text-gold ${line}`}>
        <span className="h-[2px] w-9 bg-gold-dim" />
        <span className="h-2 w-2 border-2 border-gold" />
        <span className="h-[2px] w-9 bg-gold-dim" />
      </div>
      <p className="text-lg text-muted-foreground mt-4">{subtitle}</p>
    </div>
  )
}
