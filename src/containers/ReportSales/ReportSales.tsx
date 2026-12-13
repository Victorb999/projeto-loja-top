"use client"
import { useState } from "react"

import { EmptyState } from "@/components/EmptyState/EmptyState"
import { TableReport } from "@/components/TableReport/TableReport"
import { Input } from "@/components/ui/input"
import { useSaleReport } from "@/hooks/useSaleReport"
import { today } from "@/lib/dates"
import { brl, paymentLabels } from "@/lib/format"
import { cn } from "@/lib/utils"

const daysAgo = (days: number) => {
  const date = new Date(`${today()}T12:00:00`)
  date.setDate(date.getDate() - days)
  return date.toISOString().slice(0, 10)
}

const presets = [
  {
    label: "Hoje",
    range: () => ({ dateInitial: today(), dateFinal: today() }),
  },
  {
    label: "7 dias",
    range: () => ({ dateInitial: daysAgo(6), dateFinal: today() }),
  },
  {
    label: "Este mês",
    range: () => ({
      dateInitial: `${today().slice(0, 8)}01`,
      dateFinal: today(),
    }),
  },
]

export const ReportSales = () => {
  // Opens on "Hoje", the most common question at the till.
  const [params, setParams] = useState(presets[0].range)
  const { filteredSales, totalByPaymentMethod } = useSaleReport({ params })
  const totals: Record<string, number> = totalByPaymentMethod() ?? {}
  const grandTotal = Object.values(totals).reduce(
    (sum, value) => sum + value,
    0
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex rounded-lg border bg-secondary/40 p-1">
          {presets.map(({ label, range }) => {
            const value = range()
            const active =
              value.dateInitial === params.dateInitial &&
              value.dateFinal === params.dateFinal
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => setParams(value)}
                className={cn(
                  "pressable rounded-md px-4 py-2 text-base font-medium text-muted-foreground hover:text-foreground",
                  active &&
                    "bg-primary text-primary-foreground hover:text-primary-foreground"
                )}
              >
                {label}
              </button>
            )
          })}
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm text-muted-foreground">De</span>
          <Input
            type="date"
            className="w-48"
            value={params.dateInitial}
            onChange={(event) =>
              setParams((prev) => ({
                ...prev,
                dateInitial: event.target.value,
              }))
            }
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm text-muted-foreground">Até</span>
          <Input
            type="date"
            className="w-48"
            value={params.dateFinal}
            onChange={(event) =>
              setParams((prev) => ({ ...prev, dateFinal: event.target.value }))
            }
          />
        </label>
      </div>

      {!filteredSales ? (
        <EmptyState>
          Escolha um período para ver as vendas finalizadas.
        </EmptyState>
      ) : filteredSales.length === 0 ? (
        <EmptyState>Nenhuma venda finalizada nesse período.</EmptyState>
      ) : (
        <>
          <section
            aria-label="Totais"
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
          >
            <div className="led-panel rounded-xl p-6">
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Total do período
              </p>
              <p className="led-text mt-3 font-mono text-4xl font-bold">
                {brl(grandTotal)}
              </p>
              <p className="mt-1 text-base text-muted-foreground">
                {filteredSales.length} venda
                {filteredSales.length > 1 ? "s" : ""}
              </p>
            </div>
            {Object.entries(totals).map(([method, value]) => (
              <div key={method} className="rounded-xl border bg-card p-6">
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {paymentLabels[method] ?? (method || "Sem forma")}
                </p>
                <p className="mt-3 font-mono text-3xl font-bold">
                  {brl(value)}
                </p>
                <p className="mt-1 text-base text-muted-foreground">
                  {grandTotal ? Math.round((value / grandTotal) * 100) : 0}% do
                  total
                </p>
              </div>
            ))}
          </section>
          <TableReport sales={filteredSales} />
        </>
      )}
    </div>
  )
}
