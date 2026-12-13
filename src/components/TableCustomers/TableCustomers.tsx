"use client"
import { Customer } from "@prisma/client"
import { Pencil1Icon } from "@radix-ui/react-icons"

import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { ProfileCustomer } from "@/components/ProfileCustomer/ProfileCustomer"
import { RowLink } from "@/components/RowAction/RowAction"
import {
  Selection,
  SelectAllHead,
  SelectRowCell,
} from "@/components/SelectionCheckbox/SelectionCheckbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDocument, formatPhone } from "@/lib/format"

interface Props {
  customers: Customer[]
  deleteCustomerRequest: (id: number) => Promise<void>
  selection: Selection
}

export const TableCustomers = ({
  customers,
  deleteCustomerRequest,
  selection,
}: Props) => (
  <Table>
    <TableHeader>
      <TableRow>
        <SelectAllHead selection={selection} />
        <TableHead className="w-20">Código</TableHead>
        <TableHead>Nome</TableHead>
        <TableHead>CPF/CNPJ</TableHead>
        <TableHead>Telefone</TableHead>
        <TableHead>E-mail</TableHead>
        <TableHead className="w-40 text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {customers.map((customer) => (
        <TableRow
          key={customer.id}
          data-state={
            selection.selected.includes(customer.id) ? "selected" : undefined
          }
        >
          <SelectRowCell
            selection={selection}
            id={customer.id}
            label={customer.name}
          />
          <TableCell className="font-mono text-muted-foreground">
            {customer.id}
          </TableCell>
          <TableCell className="text-lg font-semibold">
            {customer.name}
          </TableCell>
          <TableCell className="font-mono">
            {formatDocument(customer.cpfcnpj) || "-"}
          </TableCell>
          <TableCell className="font-mono">
            {formatPhone(customer.phone) || "-"}
          </TableCell>
          <TableCell className="text-muted-foreground">
            {customer.email || "-"}
          </TableCell>
          <TableCell>
            <div className="flex justify-end gap-1">
              <ProfileCustomer customer={customer} />
              <RowLink
                href={`/customer/${customer.id}`}
                label={`Editar ${customer.name}`}
              >
                <Pencil1Icon />
              </RowLink>
              <DeleteButton
                onConfirm={() => deleteCustomerRequest(customer.id)}
              />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)
