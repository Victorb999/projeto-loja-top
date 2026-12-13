import { ItemProduct } from "@/types/types"
import { Customer, Sale } from "@prisma/client"
import { create } from "zustand"

export type Store = {
  customerSelected: Customer | null
  itemsProductsSelected: ItemProduct[]
  saleSelected: Sale | null
  setCustomerSelected: (customerSelected: Customer | null) => void
  setItemProductsSelected: (itemProductsSelected: ItemProduct[]) => void
  removeItemProductsSelected: (id: number) => void
  setSaleSelected: (saleSelected: Sale | null) => void
}

const useStore = create<Store>(
  (set): Store => ({
    customerSelected: null,
    itemsProductsSelected: [],
    saleSelected: null,
    setCustomerSelected: (customerSelected: Customer | null) =>
      set((state: Store) => ({
        ...state,
        customerSelected,
      })),
    setItemProductsSelected: (itemsProductsSelected: ItemProduct[]) =>
      set((state: Store) => ({
        ...state,
        itemsProductsSelected,
      })),
    removeItemProductsSelected: (id: number) =>
      set((state: Store) => ({
        ...state,
        itemsProductsSelected: state.itemsProductsSelected.filter(
          (itemsProductsSelected) => itemsProductsSelected.id !== id
        ),
      })),
    setSaleSelected: (saleSelected: Sale | null) =>
      set((state: Store) => ({
        ...state,
        saleSelected,
      })),
  })
)
export default useStore
