"use client"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"
import { brl } from "@/lib/format"
import { cn } from "@/lib/utils"

interface Method {
  id: string
  name: string
  key: string
}

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  total: number
  methods: Method[]
  method: string
  onMethod: (id: string) => void
  onConfirm: () => void
  busy: boolean
}

// "50" or "50,00" -> 50
const parseMoney = (value: string) =>
  parseFloat(value.replace(/\./g, "").replace(",", ".")) || 0

export const PaymentDialog = ({
  open,
  onOpenChange,
  total,
  methods,
  method,
  onMethod,
  onConfirm,
  busy,
}: Props) => {
  const [received, setReceived] = useState("")
  const cash = method === "dinheiro"
  const change = parseMoney(received) - total

  const onKeyDown = (event: React.KeyboardEvent) => {
    const picked = methods.find(({ key }) => key === event.key)
    // Number keys pick a method, except while typing the cash amount.
    if (picked && !(event.target instanceof HTMLInputElement)) {
      event.preventDefault()
      onMethod(picked.id)
    } else if (event.key === "Enter" && method && !busy) {
      event.preventDefault()
      onConfirm()
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) setReceived("")
      }}
    >
      <DialogContent
        onKeyDown={onKeyDown}
        className="max-w-xl gap-6 data-[state=closed]:animate-none data-[state=open]:animate-none"
      >
        <div>
          <DialogTitle className="font-display text-3xl">Pagamento</DialogTitle>
          <DialogDescription>
            Escolha a forma com <Kbd>1</Kbd> <Kbd>2</Kbd> <Kbd>3</Kbd> e
            confirme com <Kbd>Enter</Kbd>
          </DialogDescription>
        </div>

        <div className="led-panel flex items-baseline justify-between rounded-xl px-6 py-5">
          <span className="font-mono text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Total
          </span>
          <span className="led-text font-mono text-5xl font-bold">
            {brl(total)}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Forma de pagamento"
          className="grid grid-cols-3 gap-3"
        >
          {methods.map(({ id, name, key }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={method === id}
              aria-keyshortcuts={key}
              onClick={() => onMethod(id)}
              className={cn(
                "pressable flex flex-col items-center gap-2 rounded-xl border-2 px-4 py-5 text-xl font-semibold",
                method === id
                  ? "border-neon bg-primary/20 text-foreground shadow-[0_0_24px_-6px_hsl(var(--neon)/0.6)]"
                  : "border-input text-muted-foreground hover:border-muted-foreground/50 hover:text-foreground"
              )}
            >
              <Kbd className={cn(method === id && "border-neon text-neon")}>
                {key}
              </Kbd>
              {name}
            </button>
          ))}
        </div>

        {cash && (
          <div className="grid grid-cols-2 items-end gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-base text-muted-foreground">
                Valor recebido
              </span>
              <input
                autoFocus
                inputMode="decimal"
                value={received}
                onChange={(event) => setReceived(event.target.value)}
                placeholder="0,00"
                className="h-14 rounded-lg border-2 border-input bg-secondary/60 px-4 font-mono text-2xl focus:border-neon focus:outline-none"
              />
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-base text-muted-foreground">Troco</span>
              <span
                className={cn(
                  "flex h-14 items-center font-mono text-3xl font-bold",
                  received && change >= 0
                    ? "text-success"
                    : "text-muted-foreground"
                )}
              >
                {received && change < 0
                  ? `Faltam ${brl(-change)}`
                  : brl(Math.max(change, 0))}
              </span>
            </div>
          </div>
        )}

        <Button
          size="lg"
          disabled={!method || busy}
          onClick={onConfirm}
          className="w-full"
        >
          {busy ? "Finalizando…" : "Confirmar e finalizar"}
          <Kbd className="border-white/30 bg-white/10 text-white">Enter</Kbd>
        </Button>
      </DialogContent>
    </Dialog>
  )
}
