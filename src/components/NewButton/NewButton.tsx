"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PlusIcon } from "@radix-ui/react-icons"

import { buttonVariants } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useHotkey } from "@/hooks/useHotkey"

// The page's main "create" action, also on the N key.
export const NewButton = ({ href, label }: { href: string; label: string }) => {
  const router = useRouter()
  useHotkey(
    (event) =>
      event.key.toLowerCase() === "n" && !event.ctrlKey && !event.metaKey,
    () => router.push(href)
  )

  return (
    <Link href={href} className={buttonVariants({ size: "lg" })}>
      <PlusIcon />
      {label}
      <Kbd className="border-white/30 bg-white/10 text-white">N</Kbd>
    </Link>
  )
}
