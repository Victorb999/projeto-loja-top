"use client"
import { useRef } from "react"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"

import { Kbd } from "@/components/ui/kbd"
import { useHotkey } from "@/hooks/useHotkey"

interface Props {
  placeholder: string
  onChange: (value: string) => void
}

// List search; "/" jumps into it from anywhere on the page.
export const SearchInput = ({ placeholder, onChange }: Props) => {
  const ref = useRef<HTMLInputElement>(null)
  useHotkey("/", () => ref.current?.focus())

  return (
    <div className="relative w-full max-w-xl">
      <MagnifyingGlassIcon
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <input
        ref={ref}
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.value = ""
            onChange("")
          }
        }}
        className="h-12 w-full rounded-lg border border-input bg-secondary/60 pl-12 pr-12 text-lg placeholder:text-muted-foreground focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/30"
      />
      <Kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
        /
      </Kbd>
    </div>
  )
}
