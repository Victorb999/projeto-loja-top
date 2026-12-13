"use client"
import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { useSelection } from "@/hooks/useSelection"
import { TableCustomers } from "@/components/TableCustomers/TableCustomers"
import { Input } from "@/components/ui/input"
import { useCustomer } from "@/hooks/useCustomer"

import { Customer } from "@prisma/client"

interface Props {
  customers: Customer[]
}

export const CustomerList = ({ customers }: Props) => {
  const {
    filteredCustomers,
    deleteCustomersRequest,
    filterCustomersByName,
    deleteCustomerRequest,
  } = useCustomer(customers)
  const selection = useSelection(
    filteredCustomers.map((customer) => customer.id)
  )
  const count = selection.selected.length

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <Input
          type="text"
          placeholder="Filtrar por nome"
          className="w-1/2"
          onChange={(e) => filterCustomersByName(e.target.value)}
        />
        <div className="ml-auto">
          <DeleteButton
            label={`Deletar selecionados (${count})`}
            title={`Deletar ${count} cliente(s) selecionado(s)?`}
            disabled={count === 0}
            onConfirm={() => deleteCustomersRequest(selection.selected)}
          />
        </div>
      </div>
      {filteredCustomers && filteredCustomers.length > 0 && (
        <TableCustomers
          customers={filteredCustomers}
          deleteCustomerRequest={deleteCustomerRequest}
          selection={selection}
        />
      )}
    </div>
  )
}
