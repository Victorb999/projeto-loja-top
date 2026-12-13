"use client"
import { Customer } from "@prisma/client"

import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { EmptyState } from "@/components/EmptyState/EmptyState"
import { SearchInput } from "@/components/SearchInput/SearchInput"
import { TableCustomers } from "@/components/TableCustomers/TableCustomers"
import { useCustomer } from "@/hooks/useCustomer"
import { useSelection } from "@/hooks/useSelection"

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
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput
          placeholder="Buscar por nome, CPF ou telefone"
          onChange={filterCustomersByName}
        />
        {count > 0 && (
          <div className="ml-auto">
            <DeleteButton
              label={`Deletar ${count} selecionado${count > 1 ? "s" : ""}`}
              title={`Deletar ${count} cliente(s) selecionado(s)?`}
              onConfirm={() => deleteCustomersRequest(selection.selected)}
            />
          </div>
        )}
      </div>
      {filteredCustomers.length > 0 ? (
        <TableCustomers
          customers={filteredCustomers}
          deleteCustomerRequest={deleteCustomerRequest}
          selection={selection}
        />
      ) : (
        <EmptyState>Nenhum cliente encontrado.</EmptyState>
      )}
    </div>
  )
}
