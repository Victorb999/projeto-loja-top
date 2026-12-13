"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  BackpackIcon,
  FileTextIcon,
  PersonIcon,
  ReaderIcon,
  SketchLogoIcon,
} from "@radix-ui/react-icons"

// F1, F5, F6 and F7 are left alone: browsers use them for help, reload and navigation.
const shortcuts = [
  { key: "F2", label: "Clientes", href: "/customers", Icon: PersonIcon },
  { key: "F3", label: "Produtos", href: "/products", Icon: SketchLogoIcon },
  { key: "F4", label: "Nova venda", href: "/sale/new", Icon: BackpackIcon },
  { key: "F8", label: "Vendas", href: "/sales", Icon: ReaderIcon },
  { key: "F9", label: "Relatórios", href: "/reports", Icon: FileTextIcon },
]

export const HomeShortcuts = () => {
  const router = useRouter()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const shortcut = shortcuts.find(({ key }) => key === event.key)
      if (!shortcut) return
      event.preventDefault()
      router.push(shortcut.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router])

  return (
    <nav
      aria-label="Atalhos"
      className="grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
    >
      {shortcuts.map(({ key, label, href, Icon }) => (
        <Link
          key={key}
          href={href}
          aria-keyshortcuts={key}
          className="flex flex-col items-center gap-3 rounded-lg border p-5 transition-colors hover:border-purple-500 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <Icon className="h-6 w-6 text-purple-500" />
          <span className="font-medium">{label}</span>
          <kbd className="rounded border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
            {key}
          </kbd>
        </Link>
      ))}
    </nav>
  )
}
