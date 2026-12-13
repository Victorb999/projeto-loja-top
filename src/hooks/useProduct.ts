import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"
import { useState } from "react"

interface Product {
  id: number
  name: string
  price: string
  priceSpend: string
  codeBar: string
  description: string
  active: boolean
}

export const useProduct = (products: Product[]) => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const { toast } = useToast()
  const filterProductsByName = (name: string) => {
    if (name.length >= 3) {
      const productsFilteredByName = products.filter((product) =>
        product.name.toLowerCase().includes(name.toLowerCase())
      )
      setFilteredProducts(productsFilteredByName)
    } else if (name.length === 0) {
      // Reset to the original list if the search term is empty
      setFilteredProducts(products)
    }
  }

  const handleDelete = (ids: number[]) =>
    setFilteredProducts((prev) =>
      prev.filter((product) => !ids.includes(product.id))
    )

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
        description: `${ids.length - deleted.length} de ${ids.length} não puderam ser deletados. Por favor, tente novamente.`,
        variant: "destructive",
      })
    }
  }

  const deleteProductRequest = (id: number) => deleteProductsRequest([id])

  return {
    filteredProducts,
    setFilteredProducts,
    filterProductsByName,
    deleteProductRequest,
    deleteProductsRequest,
    handleDelete,
  }
}
