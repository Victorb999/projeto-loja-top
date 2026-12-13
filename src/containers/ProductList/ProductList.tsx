"use client"
import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { EmptyState } from "@/components/EmptyState/EmptyState"
import { SearchInput } from "@/components/SearchInput/SearchInput"
import { TableProducts } from "@/components/TableProducts/TableProducts"
import { ProductRow, useProduct } from "@/hooks/useProduct"
import { useSelection } from "@/hooks/useSelection"

interface Props {
  products: ProductRow[]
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
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput
          placeholder="Buscar por nome ou código de barras"
          onChange={filterProductsByName}
        />
        {count > 0 && (
          <div className="ml-auto">
            <DeleteButton
              label={`Deletar ${count} selecionado${count > 1 ? "s" : ""}`}
              title={`Deletar ${count} produto(s) selecionado(s)?`}
              onConfirm={() => deleteProductsRequest(selection.selected)}
            />
          </div>
        )}
      </div>
      {filteredProducts.length > 0 ? (
        <TableProducts
          products={filteredProducts}
          deleteProductRequest={deleteProductRequest}
          selection={selection}
        />
      ) : (
        <EmptyState>Nenhum produto encontrado.</EmptyState>
      )}
    </div>
  )
}
