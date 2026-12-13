import { Item, Product } from "@prisma/client"
import { useState, useCallback, useEffect } from "react"

import useStore, { Store } from "@/store/store"

export const useProductSelect = () => {
  const [products, setProducts] = useState<Product[]>([])
  const saleSelected = useStore((state: Store) => state.saleSelected)
  const itemsProductsSelected = useStore(
    (state: Store) => state.itemsProductsSelected
  )

  const returnProducts = useCallback(async () => {
    const response = await fetch("/api/products?orderBy=name")
    const productsRep = await response.json()
    // An error answer is an object, not a list: keep the screen working.
    if (Array.isArray(productsRep)) setProducts(productsRep)
  }, [])

  const returnItemsProductsSaved = useCallback(async () => {
    const response = await fetch(`/api/items?saleId=${saleSelected?.id}`)
    const itemsResp = await response.json()
    if (!Array.isArray(itemsResp)) return

    const itemsProductsSelectedBefore = itemsResp.map((item: Item) => {
      return {
        id: item?.productId,
        name:
          products.find((product) => product.id === item?.productId)?.name ??
          "",
        price: parseFloat(item?.unitaryPrice.toString()) ?? 0,
        quantity: item.quantity,
      }
    })

    useStore.getState().setItemProductsSelected(itemsProductsSelectedBefore)
  }, [products, saleSelected?.id])

  // Adds `quantity` units; a product already in the cart just grows.
  const addProduct = (product: Product, quantity = 1) => {
    const items = useStore.getState().itemsProductsSelected
    const existing = items.find((item) => item.id === product.id)
    useStore.getState().setItemProductsSelected(
      existing
        ? items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...items,
            {
              id: product.id,
              name: product.name,
              price: parseFloat(product.price.toString()) || 0,
              quantity,
            },
          ]
    )
  }

  // Sets the quantity of a cart item; zero or less removes it.
  const setQuantity = (id: number, quantity: number) => {
    const items = useStore.getState().itemsProductsSelected
    useStore
      .getState()
      .setItemProductsSelected(
        quantity <= 0
          ? items.filter((item) => item.id !== id)
          : items.map((item) => (item.id === id ? { ...item, quantity } : item))
      )
  }

  useEffect(() => {
    returnProducts()
  }, [returnProducts])

  useEffect(() => {
    saleSelected && returnItemsProductsSaved()
  }, [saleSelected, returnItemsProductsSaved])

  return {
    products,
    itemsProductsSelected,
    addProduct,
    setQuantity,
  }
}
