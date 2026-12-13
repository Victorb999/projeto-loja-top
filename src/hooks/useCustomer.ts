import { useState } from "react"

import { Customer } from "@prisma/client"
import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"
import { normalize } from "@/lib/format"

const matches = (customer: Customer, query: string) => {
  const digits = query.replace(/\D/g, "")
  return (
    normalize(customer.name).includes(normalize(query)) ||
    (digits.length >= 3 &&
      Boolean(
        customer.cpfcnpj?.includes(digits) || customer.phone?.includes(digits)
      ))
  )
}

export const useCustomer = (customers: Customer[]) => {
  const { toast } = useToast()
  const [all, setAll] = useState(customers)
  const [query, setQuery] = useState("")
  const filteredCustomers = query.trim()
    ? all.filter((customer) => matches(customer, query.trim()))
    : all

  const handleDelete = (ids: number[]) =>
    setAll((prev) => prev.filter((customer) => !ids.includes(customer.id)))

  const deleteCustomersRequest = async (ids: number[]) => {
    const deleted = await deleteByIds("/api/customer", ids)
    handleDelete(deleted)
    if (deleted.length === ids.length) {
      toast({
        title: "Cliente Deletado",
        description:
          ids.length === 1
            ? "Deletamos esse cliente."
            : `Deletamos ${ids.length} clientes.`,
      })
    } else {
      toast({
        title: "Ops, algo deu errado",
        description: `${ids.length - deleted.length} de ${ids.length} não puderam ser deletados. Por favor, tente novamente.`,
        variant: "destructive",
      })
    }
  }

  const deleteCustomerRequest = (id: number) => deleteCustomersRequest([id])

  return {
    filteredCustomers,
    filterCustomersByName: setQuery,
    deleteCustomerRequest,
    deleteCustomersRequest,
    handleDelete,
  }
}
