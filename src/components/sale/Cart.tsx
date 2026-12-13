"use client"
import { Cross2Icon, MinusIcon, PlusIcon } from "@radix-ui/react-icons"

import { Kbd } from "@/components/ui/kbd"
import { brl } from "@/lib/format"
import { cn } from "@/lib/utils"
import { ItemProduct } from "@/types/types"

interface Props {
  items: ItemProduct[]
  selectedId: number | null
  onSelect: (id: number) => void
  setQuantity: (id: number, quantity: number) => void
}

const StepButton = ({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) => (
  <button
    type="button"
    tabIndex={-1}
    aria-label={label}
    onMouseDown={(event) => event.preventDefault()} // keep focus in the search
    onClick={onClick}
    className="pressable grid h-9 w-9 place-items-center rounded-lg bg-secondary text-muted-foreground hover:bg-accent hover:text-foreground"
  >
    {children}
  </button>
)

export const Cart = ({ items, selectedId, onSelect, setQuantity }: Props) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
        <p className="font-display text-2xl text-muted-foreground">
          Carrinho vazio
        </p>
        <p className="max-w-md text-lg text-muted-foreground">
          Digite o nome do produto e aperte <Kbd>Enter</Kbd>. Para várias
          unidades, comece com a quantidade: <Kbd>3*</Kbd>camiseta
        </p>
      </div>
    )
  }

  return (
    <ol aria-label="Itens da venda" className="flex flex-col">
      {items.map((item, index) => {
        const selected = item.id === selectedId
        return (
          <li
            key={item.id}
            aria-current={selected ? "true" : undefined}
            onClick={() => onSelect(item.id)}
            className={cn(
              "receipt-row relative grid cursor-pointer grid-cols-[3rem_1fr_auto_8rem_8rem_2.75rem] items-center gap-4 px-4 py-3 transition-colors hover:bg-accent/40",
              selected && "bg-primary/15 hover:bg-primary/20"
            )}
          >
            {selected && (
              <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-neon" />
            )}
            <span className="font-mono text-base text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="truncate text-xl font-medium">{item.name}</span>
            <span className="flex items-center gap-2">
              <StepButton
                label={`Diminuir ${item.name}`}
                onClick={() => setQuantity(item.id, item.quantity - 1)}
              >
                <MinusIcon />
              </StepButton>
              <span className="w-10 text-center font-mono text-2xl font-semibold">
                {item.quantity}
              </span>
              <StepButton
                label={`Aumentar ${item.name}`}
                onClick={() => setQuantity(item.id, item.quantity + 1)}
              >
                <PlusIcon />
              </StepButton>
            </span>
            <span className="text-right font-mono text-base text-muted-foreground">
              {brl(item.price)}
            </span>
            <span className="text-right font-mono text-xl font-semibold">
              {brl(item.price * item.quantity)}
            </span>
            <button
              type="button"
              tabIndex={-1}
              aria-label={`Remover ${item.name}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={(event) => {
                event.stopPropagation()
                setQuantity(item.id, 0)
              }}
              className="pressable grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/20 hover:text-rose-300"
            >
              <Cross2Icon className="h-5 w-5" />
            </button>
          </li>
        )
      })}
    </ol>
  )
}
