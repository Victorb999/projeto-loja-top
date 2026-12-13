"use client"
import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { useSelection } from "@/hooks/useSelection"
import { TableSales } from "@/components/TableSales/TableSales"
import { Button } from "@/components/ui/button"
import { useSaleList } from "@/hooks/useSaleList"
import { SaleListInterface } from "@/types/types"

interface Props {
  sales: SaleListInterface[]
}

export const SalesList = ({ sales }: Props) => {
  const {
    filteredSales,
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
        <Button onClick={() => filterSalesByStatus(null)} variant={"outline"}>
          Todas
        </Button>
        <Button onClick={() => filterSalesByStatus(false)} variant={"outline"}>
          Filtrar finalizadas
        </Button>
        <Button onClick={() => filterSalesByStatus(true)} variant={"outline"}>
          Filtrar pendentes
        </Button>
        <div className="ml-auto">
          <DeleteButton
            label={`Deletar selecionadas (${count})`}
            title={`Deletar ${count} venda(s) selecionada(s)?`}
            disabled={count === 0}
            onConfirm={() => deleteSalesRequest(selection.selected)}
          />
        </div>
      </div>

      {filteredSales.length > 0 && (
        <TableSales
          sales={filteredSales}
          deleteSaleRequest={deleteSaleRequest}
          selection={selection}
        />
      )}
    </div>
  )
}
