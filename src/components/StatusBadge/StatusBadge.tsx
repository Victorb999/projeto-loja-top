import { cn } from "@/lib/utils"

// Sale status: open sales are amber (waiting), closed ones green.
export const StatusBadge = ({ closed }: { closed: boolean }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold",
      closed ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
    )}
  >
    <span
      aria-hidden
      className={cn(
        "h-2 w-2 rounded-full",
        closed ? "bg-success" : "bg-warning"
      )}
    />
    {closed ? "Finalizada" : "Em aberto"}
  </span>
)
