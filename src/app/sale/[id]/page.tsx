"use client"
import { useRef, useState, use } from "react"
import { CheckCircledIcon, PersonIcon } from "@radix-ui/react-icons"

import { Cart } from "@/components/sale/Cart"
import { CustomerPicker } from "@/components/sale/CustomerPicker"
import { PaymentDialog } from "@/components/sale/PaymentDialog"
import { ProductSearch } from "@/components/sale/ProductSearch"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useCustomerSelect } from "@/hooks/useCustomerSelect"
import { useHotkey } from "@/hooks/useHotkey"
import { useProductSelect } from "@/hooks/useProductSelect"
import { useSale } from "@/hooks/useSale"
import { brl } from "@/lib/format"
import { calculateSaleTotalPrice } from "@/lib/sale-utils"

interface PageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ finalizada?: string; total?: string }>
}

export default function SalePage(props: PageProps) {
  const params = use(props.params)
  const searchParams = use(props.searchParams)
  const {
    saleSelected,
    itemsProductsSelected: items,
    paymentMethods,
    paymentMethod,
    setPaymentMethod,
    handleFinalizeSale,
    busy,
  } = useSale({ id: params.id })
  const { products, addProduct, setQuantity } = useProductSelect()
  const {
    customers,
    customerSelected,
    setCustomerSelectedById,
    removeClientSelected,
  } = useCustomerSelect()

  const searchRef = useRef<HTMLInputElement>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [customerOpen, setCustomerOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)

  const total = calculateSaleTotalPrice(items)
  const units = items.reduce((sum, item) => sum + item.quantity, 0)
  const canFinish = items.length > 0
  const selected =
    items.find((item) => item.id === selectedId) ?? items[items.length - 1]

  const focusSearch = () =>
    requestAnimationFrame(() => searchRef.current?.focus())

  useHotkey("F7", () => setCustomerOpen(true))
  useHotkey("F10", () => canFinish && setPaymentOpen(true))
  useHotkey(
    (event) => event.ctrlKey && event.key.toLowerCase() === "s",
    () => canFinish && handleFinalizeSale(true)
  )
  useHotkey("/", focusSearch)

  // While the search is empty, the keyboard drives the cart.
  const onIdleKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!selected) return
    const index = items.indexOf(selected)
    const keys: Record<string, () => void> = {
      ArrowUp: () => setSelectedId(items[Math.max(index - 1, 0)].id),
      ArrowDown: () =>
        setSelectedId(items[Math.min(index + 1, items.length - 1)].id),
      "+": () => setQuantity(selected.id, selected.quantity + 1),
      "-": () => setQuantity(selected.id, selected.quantity - 1),
      Delete: () => setQuantity(selected.id, 0),
    }
    const action = keys[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }

  return (
    <main className="grid min-h-dvh grid-cols-1 xl:grid-cols-[minmax(0,1fr)_26rem]">
      <section className="flex min-w-0 flex-col gap-5 p-6 lg:p-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
              {saleSelected ? `Venda nº ${saleSelected.id}` : "Nova venda"}
            </span>
            <h1 className="font-display text-4xl">Caixa</h1>
          </div>
          {searchParams.finalizada && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2 text-lg text-success"
            >
              <CheckCircledIcon className="h-5 w-5" />
              Venda nº {searchParams.finalizada} finalizada ·{" "}
              <span className="font-mono font-semibold">
                {brl(searchParams.total)}
              </span>
            </p>
          )}
        </header>

        <ProductSearch
          ref={searchRef}
          products={products}
          onIdleKey={onIdleKey}
          onAdd={(product, quantity) => {
            addProduct(product, quantity)
            setSelectedId(product.id)
          }}
        />

        <div className="flex flex-1 flex-col overflow-hidden rounded-xl border bg-card">
          <Cart
            items={items}
            selectedId={selected?.id ?? null}
            onSelect={(id) => {
              setSelectedId(id)
              focusSearch()
            }}
            setQuantity={(id, quantity) => {
              setQuantity(id, quantity)
              focusSearch()
            }}
          />
        </div>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 text-base text-muted-foreground">
          <span>
            <Kbd>↑</Kbd> <Kbd>↓</Kbd> escolher item
          </span>
          <span>
            <Kbd>+</Kbd> <Kbd>−</Kbd> quantidade
          </span>
          <span>
            <Kbd>Del</Kbd> remover
          </span>
          <span>
            <Kbd>/</Kbd> voltar à busca
          </span>
        </footer>
      </section>

      <aside className="flex flex-col gap-5 border-t bg-card p-6 xl:sticky xl:top-0 xl:h-dvh xl:border-l xl:border-t-0">
        <button
          type="button"
          onClick={() => setCustomerOpen(true)}
          className="pressable flex items-center gap-4 rounded-xl border bg-secondary/50 p-4 text-left hover:border-muted-foreground/40"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/20 text-neon">
            <PersonIcon className="h-6 w-6" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm text-muted-foreground">Cliente</span>
            <span className="truncate text-xl font-semibold">
              {customerSelected?.name ?? "Venda avulsa"}
            </span>
          </span>
          <Kbd>F7</Kbd>
        </button>

        <div className="led-panel flex flex-1 flex-col justify-end gap-2 rounded-xl p-6">
          <span className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
            Total
          </span>
          <span
            aria-live="polite"
            className="led-text break-all font-mono text-6xl font-bold leading-none"
          >
            {brl(total)}
          </span>
          <span className="font-mono text-lg text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "itens"} · {units}{" "}
            {units === 1 ? "unidade" : "unidades"}
          </span>
        </div>

        <Button
          size="lg"
          disabled={!canFinish}
          onClick={() => setPaymentOpen(true)}
        >
          Finalizar venda
          <Kbd className="border-white/30 bg-white/10 text-white">F10</Kbd>
        </Button>
        <Button
          variant="secondary"
          disabled={!canFinish || busy}
          onClick={() => handleFinalizeSale(true)}
        >
          Salvar para depois
          <Kbd>Ctrl S</Kbd>
        </Button>
      </aside>

      <CustomerPicker
        open={customerOpen}
        onOpenChange={(open) => {
          setCustomerOpen(open)
          if (!open) focusSearch()
        }}
        customers={customers}
        onPick={(customer) =>
          customer
            ? setCustomerSelectedById(customer.id.toString())
            : removeClientSelected()
        }
      />
      <PaymentDialog
        open={paymentOpen}
        onOpenChange={(open) => {
          setPaymentOpen(open)
          if (!open) focusSearch()
        }}
        total={total}
        methods={paymentMethods}
        method={paymentMethod}
        onMethod={setPaymentMethod}
        onConfirm={() => handleFinalizeSale(false)}
        busy={busy}
      />
    </main>
  )
}
