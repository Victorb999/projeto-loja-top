"use client"
import { forwardRef, useState } from "react"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"
import { Product } from "@prisma/client"

import { brl, normalize } from "@/lib/format"
import { cn } from "@/lib/utils"

const MAX_RESULTS = 8

// "3*camiseta" -> { quantity: 3, term: "camiseta" }
export const parseQuery = (query: string) => {
  const match = query.match(/^\s*(\d+)\s*[*xX]\s*(.*)$/)
  return match
    ? { quantity: Math.max(1, parseInt(match[1])), term: match[2].trim() }
    : { quantity: 1, term: query.trim() }
}

export const searchProducts = (products: Product[], term: string) => {
  if (!term) return []
  const needle = normalize(term)
  return products
    .filter(
      (product) =>
        normalize(product.name).includes(needle) ||
        product.codeBar?.startsWith(term)
    )
    .slice(0, MAX_RESULTS)
}

interface Props {
  products: Product[]
  onAdd: (product: Product, quantity: number) => void
  // Keys the search does not use while empty (cart navigation, +/-).
  onIdleKey?: (event: React.KeyboardEvent<HTMLInputElement>) => void
}

export const ProductSearch = forwardRef<HTMLInputElement, Props>(
  ({ products, onAdd, onIdleKey }, ref) => {
    const [query, setQuery] = useState("")
    const [active, setActive] = useState(0)

    const { quantity, term } = parseQuery(query)
    const results = searchProducts(products, term)
    const exactCode = products.find((product) => product.codeBar === term)

    const add = (product: Product | undefined) => {
      if (!product) return
      onAdd(product, quantity)
      setQuery("")
      setActive(0)
    }

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (!query) return onIdleKey?.(event)
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault()
        const step = event.key === "ArrowDown" ? 1 : -1
        setActive((current) =>
          results.length
            ? (current + step + results.length) % results.length
            : 0
        )
      } else if (event.key === "Enter") {
        event.preventDefault()
        // A scanned or typed barcode wins over the name list.
        add(exactCode ?? results[active])
      } else if (event.key === "Escape") {
        setQuery("")
        setActive(0)
      }
    }

    return (
      <div className="relative">
        <label htmlFor="product-search" className="sr-only">
          Buscar produto por nome ou código de barras
        </label>
        <MagnifyingGlassIcon
          className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-neon"
          aria-hidden
        />
        <input
          id="product-search"
          ref={ref}
          autoFocus
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="product-results"
          aria-activedescendant={
            results.length ? `product-option-${results[active]?.id}` : undefined
          }
          placeholder="Produto ou código de barras"
          className="h-16 w-full rounded-xl border-2 border-input bg-secondary/60 pl-14 pr-40 font-mono text-2xl placeholder:font-sans placeholder:text-xl placeholder:text-muted-foreground focus:border-neon focus:outline-none focus:ring-4 focus:ring-neon/15"
        />
        {quantity > 1 && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-md bg-primary px-2.5 py-1 font-mono text-lg font-bold text-primary-foreground">
            {quantity}×
          </span>
        )}

        {term && (
          <ul
            id="product-results"
            role="listbox"
            className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/60"
          >
            {results.length === 0 && (
              <li className="px-5 py-4 text-lg text-muted-foreground">
                Nenhum produto para “{term}”
              </li>
            )}
            {results.map((product, index) => (
              <li
                key={product.id}
                id={`product-option-${product.id}`}
                role="option"
                aria-selected={index === active}
                onMouseDown={(event) => {
                  event.preventDefault() // keep focus in the search
                  add(product)
                }}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "flex cursor-pointer items-center gap-4 px-5 py-3",
                  index === active && "bg-primary/20"
                )}
              >
                <span className="flex-1 text-lg font-medium">
                  {product.name}
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  {product.codeBar}
                </span>
                <span className="w-32 text-right font-mono text-lg">
                  {brl(product.price.toString())}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
)
ProductSearch.displayName = "ProductSearch"
