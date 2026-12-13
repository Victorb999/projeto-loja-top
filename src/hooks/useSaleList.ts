import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"
import { SaleListInterface } from "@/types/types"
import { useState } from "react"

export const useSaleList = (sales: SaleListInterface[]) => {
  const { toast } = useToast()
  const [filteredSales, setFilteredSales] = useState(sales)

  const filterSalesByStatus = (isOpen: boolean | null) => {
    if (isOpen === null) {
      setFilteredSales(sales)
      return
    }
    const salesFiltered = sales.filter((sale) => {
      if (isOpen) {
        return sale.finalDate === null
      }
      return sale.finalDate
    })
    setFilteredSales(salesFiltered)
  }

  const handleDelete = (ids: number[]) =>
    setFilteredSales((prev) => prev.filter((sale) => !ids.includes(sale.id)))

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
    filterSalesByStatus,
    deleteSaleRequest,
    deleteSalesRequest,
  }
}
