import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

// An icon-only link in a table row; `label` is what screen readers and tooltips say.
export const RowLink = ({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) => (
  <Link
    href={href}
    aria-label={label}
    title={label}
    className={buttonVariants({ variant: "ghost", size: "icon" })}
  >
    {children}
  </Link>
)
