import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"
import { SaleListInterface } from "@/types/types"
import { useState } from "react"

// null = all, true = open only, false = closed only
export type SaleStatusFilter = boolean | null

export const useSaleList = (sales: SaleListInterface[]) => {
  const { toast } = useToast()
  const [all, setAll] = useState(sales)
  const [status, setStatus] = useState<SaleStatusFilter>(null)
  const filteredSales =
    status === null
      ? all
      : all.filter((sale) =>
          status ? sale.finalDate === null : sale.finalDate
        )

  const handleDelete = (ids: number[]) =>
    setAll((prev) => prev.filter((sale) => !ids.includes(sale.id)))

  const deleteSalesRequest = async (ids: number[]) => {
    const deleted = await deleteByIds("/api/sale", ids)
    handleDelete(deleted)
    if (deleted.length === ids.length) {
      toast({
        title: "Venda Deletada",
        description:
          ids.length === 1
            ? "Deletamos essa venda"
            : `Deletamos ${ids.length} vendas.`,
      })
    } else {
      toast({
        title: "Ops, algo deu errado",
        description: `${ids.length - deleted.length} de ${ids.length} não puderam ser deletados. Por favor, tente novamente.`,
        variant: "destructive",
      })
    }
  }

  const deleteSaleRequest = (id: number) => deleteSalesRequest([id])

  return {
    filteredSales,
    status,
    filterSalesByStatus: setStatus,
    deleteSaleRequest,
    deleteSalesRequest,
  }
}
