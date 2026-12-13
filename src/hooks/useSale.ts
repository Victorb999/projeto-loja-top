import { useCallback, useEffect, useState } from "react"

import useStore, { Store } from "@/store/store"
import { useToast } from "@/components/ui/use-toast"
import {
  calculateSaleTotalPrice,
  isFinalizeButtonDisabled,
  mapItemsToSaleApi,
} from "@/lib/sale-utils"

interface SaleProps {
  id: string
}
export const useSale = ({ id }: SaleProps) => {
  //esperar pra testar next 15 novos hooks
  const { toast } = useToast()

  const customerSelected = useStore((state: Store) => state.customerSelected)
  const saleSelected = useStore((state: Store) => state.saleSelected)
  const itemsProductsSelected = useStore(
    (state: Store) => state.itemsProductsSelected
  )
  const [paymentMethod, setPaymentMethod] = useState("")

  const registerSale = useCallback(async () => {
    // The store outlives client-side navigation: never carry the last sale over.
    useStore.setState({
      saleSelected: null,
      customerSelected: null,
      itemsProductsSelected: [],
    })
    // A new sale only reaches the database when it is saved or finished.
    if (id == "new") return
    const response = await fetch(`/api/sale/${id}`, {
      method: "GET",
    })
    const data = await response.json()
    useStore.getState().setSaleSelected(data)
  }, [id])

  useEffect(() => {
    registerSale()
  }, [registerSale])

  const [busy, setBusy] = useState(false)

  const handleFinalizeSale = async (onlySave = false) => {
    if (busy) return
    setBusy(true)
    const totalPrice = calculateSaleTotalPrice(itemsProductsSelected)

    try {
      let saleId = saleSelected?.id
      if (!saleId) {
        const created = await fetch("/api/sales", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            numberItems: 0,
            paymentMethod: null,
            totalPrice: 0,
            finalDate: null,
          }),
        })
        if (!created.ok) throw new Error("Create failed")
        saleId = (await created.json()).newSale.id
      }

      const response = await fetch(`/api/sale/${saleId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerId: customerSelected?.id ?? null,
          numberItems: itemsProductsSelected.length,
          paymentMethod: paymentMethod,
          totalPrice,
          items: mapItemsToSaleApi(itemsProductsSelected, saleId),
          finalDate: onlySave ? null : new Date(),
        }),
      })
      if (!response.ok) throw new Error("Save failed")

      if (!onlySave) {
        // A full load on purpose: same route, so only a reload resets the till.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign(
          `/sale/new?finalizada=${saleId}&total=${totalPrice}`
        )
        return
      } else {
        if (!saleSelected) {
          // Set only now that the items are stored: the cart reloads them from the sale.
          useStore.getState().setSaleSelected((await response.json()).newSale)
          window.history.replaceState(null, "", `/sale/${saleId}`)
        }
        toast({
          title: "Venda salva com sucesso!",
          description: "Salvamos sua venda no sistema.",
        })
      }
    } catch (error) {
      toast({
        title: "Erro ao cadastrar venda",
        description: "Por favor, tente novamente.",
        variant: "destructive",
      })
    } finally {
      setBusy(false)
    }
  }

  // The number is the key that picks the method in the payment step.
  const paymentMethods = [
    { name: "Dinheiro", id: "dinheiro", key: "1" },
    { name: "Pix", id: "pix", key: "2" },
    { name: "Cartão", id: "cartao", key: "3" },
  ]

  const disableButtonFinish = isFinalizeButtonDisabled(
    saleSelected,
    itemsProductsSelected.length,
    paymentMethod
  )

  return {
    customerSelected,
    saleSelected,
    itemsProductsSelected,
    paymentMethods,
    paymentMethod,
    setPaymentMethod,
    disableButtonFinish,
    handleFinalizeSale,
    busy,
    removeItemProductsSelected: useStore.getState().removeItemProductsSelected,
  }
}
