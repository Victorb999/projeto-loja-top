"use client"
import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BackpackIcon,
  FileTextIcon,
  HomeIcon,
  PersonIcon,
  ReaderIcon,
  SketchLogoIcon,
} from "@radix-ui/react-icons"

import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

// F1, F5, F6 and F7 are left alone: browsers use them for help, reload and navigation.
const navItems = [
  { key: "", label: "Início", href: "/", Icon: HomeIcon, match: /^\/$/ },
  {
    key: "F4",
    label: "Nova venda",
    href: "/sale/new",
    Icon: BackpackIcon,
    match: /^\/sale\//,
  },
  {
    key: "F8",
    label: "Vendas",
    href: "/sales",
    Icon: ReaderIcon,
    match: /^\/sales/,
  },
  {
    key: "F2",
    label: "Clientes",
    href: "/customers",
    Icon: PersonIcon,
    match: /^\/customers?/,
  },
  {
    key: "F3",
    label: "Produtos",
    href: "/products",
    Icon: SketchLogoIcon,
    match: /^\/products?/,
  },
  {
    key: "F9",
    label: "Relatórios",
    href: "/reports",
    Icon: FileTextIcon,
    match: /^\/reports/,
  },
]

const shortcuts = navItems.filter(({ key }) => key)

export const AppSidebar = () => {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const item = shortcuts.find(({ key }) => key === event.key)
      if (!item) return
      event.preventDefault()
      // A new sale always starts fresh, even from the sale screen.
      if (item.href === "/sale/new") window.location.assign(item.href)
      else router.push(item.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router])

  return (
    <aside className="border-b bg-card lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-5 py-4 lg:py-6">
        <Image
          src="/logo.svg"
          alt="Loja TOP"
          width={150}
          height={50}
          priority
        />
      </div>
      <nav
        aria-label="Menu principal"
        className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible"
      >
        {navItems.map(({ key, label, href, Icon, match }) => {
          const active = match.test(pathname)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              aria-keyshortcuts={key || undefined}
              className={cn(
                "pressable group relative flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
                active && "bg-secondary text-foreground"
              )}
            >
              {active && (
                <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-neon shadow-[0_0_12px_hsl(var(--neon))]" />
              )}
              <Icon
                className={cn("h-5 w-5", active && "text-neon")}
                aria-hidden
              />
              <span className="flex-1">{label}</span>
              {key && <Kbd className="hidden lg:inline-flex">{key}</Kbd>}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
