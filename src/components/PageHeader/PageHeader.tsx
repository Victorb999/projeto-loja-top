interface Props {
  title: string
  // Small line above the title, e.g. a section name or a count.
  eyebrow?: string
  description?: React.ReactNode
  actions?: React.ReactNode
}

export const PageHeader = ({ title, eyebrow, description, actions }: Props) => (
  <header className="flex flex-wrap items-end justify-between gap-4">
    <div className="flex flex-col gap-1">
      {eyebrow && (
        <span className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
          {eyebrow}
        </span>
      )}
      <h1 className="font-display text-4xl">{title}</h1>
      {description && (
        <p className="text-lg text-muted-foreground">{description}</p>
      )}
    </div>
    {actions && (
      <div className="flex flex-wrap items-center gap-3">{actions}</div>
    )}
  </header>
)
