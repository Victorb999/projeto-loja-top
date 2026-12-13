import { cn } from "@/lib/utils"

// A keyboard key hint, e.g. <Kbd>F2</Kbd>.
export const Kbd = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => (
  <kbd
    className={cn(
      "inline-flex min-w-7 items-center justify-center rounded-md border border-b-2 border-input bg-background/60 px-1.5 py-0.5 font-mono text-xs font-medium text-muted-foreground",
      className
    )}
  >
    {children}
  </kbd>
)
