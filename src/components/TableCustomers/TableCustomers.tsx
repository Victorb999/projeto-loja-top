"use client"
import { Customer } from "@prisma/client"

import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import {
  Selection,
  SelectAllHead,
  SelectRowCell,
} from "@/components/SelectionCheckbox/SelectionCheckbox"
import { EditButton } from "@/components/EditButton/EditButton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ProfileCustomer } from "@/components/ProfileCustomer/ProfileCustomer"

interface Props {
  customers: Customer[]
  deleteCustomerRequest: (id: number) => Promise<void>
  selection: Selection
}

export const TableCustomers = ({
  customers,
  deleteCustomerRequest,
  selection,
}: Props) => {
  return (
    <>
      <Table className="min-w-full rounded overflow-hidden">
        <TableHeader>
          <TableRow className="bg-purple-500">
            <SelectAllHead selection={selection} />
            <TableHead className="text-white">Detalhes</TableHead>
            <TableHead className="text-white">Código</TableHead>
            <TableHead className="text-white">Nome</TableHead>
            <TableHead className="text-white">CPF/CNPJ</TableHead>
            <TableHead className="text-white">Telefone</TableHead>
            <TableHead className="text-white">Email</TableHead>
            <TableHead className="text-white">Editar</TableHead>
            <TableHead className="text-white">Deletar</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer: Customer) => (
            <TableRow
              key={customer.id}
              className="border-y"
              data-state={
                selection.selected.includes(customer.id)
                  ? "selected"
                  : undefined
              }
            >
              <SelectRowCell
                selection={selection}
                id={customer.id}
                label={customer.name}
              />
              <TableCell className="flex justify-center">
                <ProfileCustomer customer={customer} />
              </TableCell>
              <TableCell>{customer.id}</TableCell>
              <TableCell>{customer.name}</TableCell>
              <TableCell>{customer.cpfcnpj}</TableCell>
              <TableCell>{customer.phone}</TableCell>
              <TableCell>{customer.email}</TableCell>
              <TableCell>
                <EditButton url={`/customer/${customer.id}`} />
              </TableCell>
              <TableCell>
                <DeleteButton
                  onConfirm={() => deleteCustomerRequest(customer.id)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
