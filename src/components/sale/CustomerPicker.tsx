"use client"
import { useState } from "react"
import { Customer } from "@prisma/client"
import { MagnifyingGlassIcon } from "@radix-ui/react-icons"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"
import { formatDocument, formatPhone, normalize } from "@/lib/format"
import { cn } from "@/lib/utils"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  customers: Customer[]
  onPick: (customer: Customer | null) => void
}

export const filterCustomers = (customers: Customer[], query: string) => {
  const needle = normalize(query.trim())
  const digits = query.replace(/\D/g, "")
  return customers.filter(
    (customer) =>
      normalize(customer.name).includes(needle) ||
      (digits.length >= 3 &&
        (customer.cpfcnpj?.includes(digits) ||
          customer.phone?.includes(digits)))
  )
}

export const CustomerPicker = ({
  open,
  onOpenChange,
  customers,
  onPick,
}: Props) => {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  // Index 0 is always "Sem cliente".
  const results = filterCustomers(customers, query).slice(0, 7)
  const options: (Customer | null)[] = [null, ...results]

  const pick = (customer: Customer | null) => {
    onPick(customer)
    onOpenChange(false)
    setQuery("")
    setActive(0)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      const step = event.key === "ArrowDown" ? 1 : -1
      setActive((current) => (current + step + options.length) % options.length)
    } else if (event.key === "Enter") {
      event.preventDefault()
      pick(options[active])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Opened by keyboard many times a day: no open/close animation. */}
      <DialogContent className="top-[18%] max-w-2xl translate-y-0 gap-0 overflow-hidden p-0 data-[state=closed]:animate-none data-[state=open]:animate-none">
        <DialogTitle className="sr-only">Escolher cliente</DialogTitle>
        <DialogDescription className="sr-only">
          Busque por nome, CPF ou telefone
        </DialogDescription>
        <div className="relative border-b">
          <MagnifyingGlassIcon
            className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-neon"
            aria-hidden
          />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              // Typing means looking for someone: start on the first match.
              setActive(
                value.trim() && filterCustomers(customers, value).length ? 1 : 0
              )
            }}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded
            aria-controls="customer-results"
            aria-label="Buscar cliente por nome, CPF ou telefone"
            placeholder="Nome, CPF ou telefone"
            className="h-16 w-full bg-transparent pl-14 pr-14 text-xl placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <ul
          id="customer-results"
          role="listbox"
          className="max-h-[50vh] overflow-y-auto p-2"
        >
          {options.map((customer, index) => (
            <li
              key={customer?.id ?? "none"}
              role="option"
              aria-selected={index === active}
              onClick={() => pick(customer)}
              onMouseEnter={() => setActive(index)}
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-lg px-4 py-3",
                index === active && "bg-primary/20"
              )}
            >
              {customer ? (
                <>
                  <span className="flex-1 text-lg font-medium">
                    {customer.name}
                  </span>
                  <span className="font-mono text-base text-muted-foreground">
                    {formatDocument(customer.cpfcnpj) ??
                      formatPhone(customer.phone) ??
                      ""}
                  </span>
                </>
              ) : (
                <span className="flex-1 text-lg text-muted-foreground">
                  Sem cliente (venda avulsa)
                </span>
              )}
            </li>
          ))}
          {results.length === 0 && query && (
            <li className="px-4 py-3 text-lg text-muted-foreground">
              Nenhum cliente para “{query}”
            </li>
          )}
        </ul>
        <div className="flex gap-5 border-t px-5 py-3 text-sm text-muted-foreground">
          <span>
            <Kbd>↑</Kbd> <Kbd>↓</Kbd> navegar
          </span>
          <span>
            <Kbd>Enter</Kbd> escolher
          </span>
          <span>
            <Kbd>Esc</Kbd> fechar
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
