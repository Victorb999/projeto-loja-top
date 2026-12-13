import { useState } from "react"

import { Customer } from "@prisma/client"
import { useToast } from "@/components/ui/use-toast"
import { deleteByIds } from "@/lib/delete-by-ids"

export const useCustomer = (customers: Customer[]) => {
  const { toast } = useToast()
  const [filteredCustomers, setFilteredCustomers] = useState(customers)

  const filterCustomersByName = (name: string) => {
    if (name.length >= 3) {
      const customersFilteredByName = customers.filter((customer) =>
        customer.name.toLowerCase().includes(name.toLowerCase())
      )

      setFilteredCustomers(customersFilteredByName)
    } else if (name.length === 0) {
      // Reset to the original list if the search term is empty
      setFilteredCustomers(customers)
    }
  }

  const handleDelete = (ids: number[]) =>
    setFilteredCustomers((prev) =>
      prev.filter((customer) => !ids.includes(customer.id))
    )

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
    setFilteredCustomers,
    filterCustomersByName,
    deleteCustomerRequest,
    deleteCustomersRequest,
    handleDelete,
  }
}
