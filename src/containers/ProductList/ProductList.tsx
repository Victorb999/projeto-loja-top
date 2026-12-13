"use client"
import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { useSelection } from "@/hooks/useSelection"
import { TableProducts } from "@/components/TableProducts/TableProducts"
import { Input } from "@/components/ui/input"
import { useProduct } from "@/hooks/useProduct"

interface Product {
  id: number
  name: string
  price: string
  priceSpend: string
  codeBar: string
  description: string
  active: boolean
}

interface Props {
  products: Product[]
}

export const ProductList = ({ products }: Props) => {
  const {
    filteredProducts,
    deleteProductsRequest,
    filterProductsByName,
    deleteProductRequest,
  } = useProduct(products)
  const selection = useSelection(filteredProducts.map((product) => product.id))
  const count = selection.selected.length

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <Input
          type="text"
          placeholder="Filtrar por nome"
          className="w-1/2"
          onChange={(e) => filterProductsByName(e.target.value)}
        />
        <div className="ml-auto">
          <DeleteButton
            label={`Deletar selecionados (${count})`}
            title={`Deletar ${count} produto(s) selecionado(s)?`}
            disabled={count === 0}
            onConfirm={() => deleteProductsRequest(selection.selected)}
          />
        </div>
      </div>
      {filteredProducts && filteredProducts.length > 0 && (
        <TableProducts
          products={filteredProducts}
          deleteProductRequest={deleteProductRequest}
          selection={selection}
        />
      )}
    </div>
  )
}
