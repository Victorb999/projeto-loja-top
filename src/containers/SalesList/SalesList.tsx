"use client"
import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { EmptyState } from "@/components/EmptyState/EmptyState"
import { TableSales } from "@/components/TableSales/TableSales"
import { SaleStatusFilter, useSaleList } from "@/hooks/useSaleList"
import { useSelection } from "@/hooks/useSelection"
import { cn } from "@/lib/utils"
import { SaleListInterface } from "@/types/types"

interface Props {
  sales: SaleListInterface[]
}

const filters: { label: string; value: SaleStatusFilter }[] = [
  { label: "Todas", value: null },
  { label: "Em aberto", value: true },
  { label: "Finalizadas", value: false },
]

export const SalesList = ({ sales }: Props) => {
  const {
    filteredSales,
    status,
    deleteSalesRequest,
    filterSalesByStatus,
    deleteSaleRequest,
  } = useSaleList(sales)
  const selection = useSelection(
    filteredSales.filter((sale) => !sale.finalDate).map((sale) => sale.id)
  )
  const count = selection.selected.length

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <div
          role="radiogroup"
          aria-label="Filtrar vendas"
          className="flex rounded-lg border bg-secondary/40 p-1"
        >
          {filters.map(({ label, value }) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={status === value}
              onClick={() => filterSalesByStatus(value)}
              className={cn(
                "pressable rounded-md px-4 py-2 text-base font-medium text-muted-foreground hover:text-foreground",
                status === value &&
                  "bg-primary text-primary-foreground hover:text-primary-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {count > 0 && (
          <div className="ml-auto">
            <DeleteButton
              label={`Deletar ${count} selecionada${count > 1 ? "s" : ""}`}
              title={`Deletar ${count} venda(s) selecionada(s)?`}
              onConfirm={() => deleteSalesRequest(selection.selected)}
            />
          </div>
        )}
      </div>

      {filteredSales.length > 0 ? (
        <TableSales
          sales={filteredSales}
          deleteSaleRequest={deleteSaleRequest}
          selection={selection}
        />
      ) : (
        <EmptyState>Nenhuma venda aqui.</EmptyState>
      )}
    </div>
  )
}
