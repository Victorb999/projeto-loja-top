import Link from "next/link"
import { ArrowRightIcon, BackpackIcon } from "@radix-ui/react-icons"

import { Kbd } from "@/components/ui/kbd"
import { dayRange, today } from "@/lib/dates"
import { brl, formatDateTime } from "@/lib/format"
import prisma from "@/lib/prisma"

// Live numbers: never render this page at build time.
export const dynamic = "force-dynamic"

const greeting = () => {
  const hour = Number(
    new Date().toLocaleString("en-US", {
      hour: "numeric",
      hour12: false,
      timeZone: "America/Sao_Paulo",
    })
  )
  return hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite"
}

const Stat = ({
  label,
  value,
  hint,
  glow = false,
}: {
  label: string
  value: string
  hint?: string
  glow?: boolean
}) => (
  <div
    className={
      glow ? "led-panel rounded-xl p-6" : "rounded-xl border bg-card p-6"
    }
  >
    <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
      {label}
    </p>
    <p
      className={`mt-3 font-mono text-4xl font-bold ${glow ? "led-text" : ""}`}
    >
      {value}
    </p>
    {hint && <p className="mt-1 text-base text-muted-foreground">{hint}</p>}
  </div>
)

export default async function Home() {
  const day = today()
  const openWhere = { finalDate: null, numberItems: { gt: 0 } }
  const [closedToday, openCount, openSales] = await Promise.all([
    prisma.sale.aggregate({
      where: { finalDate: dayRange(day) },
      _sum: { totalPrice: true },
      _count: true,
    }),
    prisma.sale.count({ where: openWhere }),
    prisma.sale.findMany({
      where: openWhere,
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        totalPrice: true,
        numberItems: true,
        createdAt: true,
        Customer: { select: { name: true } },
      },
    }),
  ])
  const revenue = Number(closedToday._sum.totalPrice ?? 0)
  const average = closedToday._count ? revenue / closedToday._count : 0

  return (
    <main className="flex flex-col gap-8 p-6 lg:p-10">
      <header>
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            timeZone: "America/Sao_Paulo",
          })}
        </p>
        <h1 className="font-display text-5xl">{greeting()}!</h1>
      </header>

      <Link
        href="/sale/new"
        className="pressable group relative flex items-center gap-6 overflow-hidden rounded-2xl bg-primary p-8 text-primary-foreground shadow-[0_20px_60px_-20px_hsl(var(--primary))] hover:bg-primary/90"
      >
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-white/15">
          <BackpackIcon className="h-8 w-8" />
        </span>
        <span className="flex flex-1 flex-col">
          <span className="font-display text-3xl">Nova venda</span>
          <span className="text-lg text-white/80">
            Abra o caixa e comece a passar os produtos
          </span>
        </span>
        <Kbd className="border-white/30 bg-white/10 px-3 py-1 text-lg text-white">
          F4
        </Kbd>
        <ArrowRightIcon className="h-7 w-7 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>

      <section
        aria-label="Resumo de hoje"
        className="grid gap-4 md:grid-cols-3"
      >
        <Stat label="Faturado hoje" value={brl(revenue)} glow />
        <Stat
          label="Vendas fechadas"
          value={String(closedToday._count)}
          hint={
            closedToday._count
              ? `Ticket médio ${brl(average)}`
              : "Nenhuma ainda hoje"
          }
        />
        <Stat
          label="Em aberto"
          value={String(openCount)}
          hint="Vendas salvas para depois"
        />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">Vendas em aberto</h2>
          <Link href="/sales" className="text-lg text-neon hover:underline">
            Ver todas <Kbd>F8</Kbd>
          </Link>
        </div>
        {openSales.length === 0 ? (
          <p className="rounded-xl border border-dashed p-6 text-lg text-muted-foreground">
            Nenhuma venda esperando. Tudo em dia.
          </p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {openSales.map((sale) => (
              <li key={sale.id}>
                <Link
                  href={`/sale/${sale.id}`}
                  className="pressable flex items-center gap-4 rounded-xl border bg-card p-5 hover:border-neon/50"
                >
                  <span className="font-mono text-lg text-muted-foreground">
                    nº {sale.id}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-lg font-semibold">
                      {sale.Customer?.name ?? "Venda avulsa"}
                    </span>
                    <span className="text-base text-muted-foreground">
                      {sale.numberItems}{" "}
                      {sale.numberItems === 1 ? "item" : "itens"} ·{" "}
                      {formatDateTime(sale.createdAt)}
                    </span>
                  </span>
                  <span className="font-mono text-xl font-semibold">
                    {brl(sale.totalPrice.toString())}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
