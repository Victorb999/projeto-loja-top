import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"
import { normalize } from "@/lib/format"
import { useState } from "react"

export interface ProductRow {
  id: number
  name: string
  price: string
  priceSpend: string
  codeBar: string
  description: string
  active: boolean
}

export const useProduct = (products: ProductRow[]) => {
  const [all, setAll] = useState(products)
  const [query, setQuery] = useState("")
  const { toast } = useToast()
  const term = query.trim()
  const filteredProducts = term
    ? all.filter(
        (product) =>
          normalize(product.name).includes(normalize(term)) ||
          product.codeBar?.startsWith(term)
      )
    : all

  const handleDelete = (ids: number[]) =>
    setAll((prev) => prev.filter((product) => !ids.includes(product.id)))

  const deleteProductsRequest = async (ids: number[]) => {
    const deleted = await deleteByIds("/api/product", ids)
    handleDelete(deleted)
    if (deleted.length === ids.length) {
      toast({
        title: "Produto Deletado",
        description:
          ids.length === 1
            ? "Deletamos esse produto com sucesso."
            : `Deletamos ${ids.length} produtos.`,
      })
    } else {
      toast({
        title: "Ops, algo deu errado",
        description: `${ids.length - deleted.length} de ${ids.length} não puderam ser deletados. Produtos que já foram vendidos não podem ser apagados.`,
        variant: "destructive",
      })
    }
  }

  const deleteProductRequest = (id: number) => deleteProductsRequest([id])

  return {
    filteredProducts,
    filterProductsByName: setQuery,
    deleteProductRequest,
    deleteProductsRequest,
    handleDelete,
  }
}
