import { ArrowRightIcon } from "@radix-ui/react-icons"

import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
import { RowLink } from "@/components/RowAction/RowAction"
import {
  Selection,
  SelectAllHead,
  SelectRowCell,
} from "@/components/SelectionCheckbox/SelectionCheckbox"
import { StatusBadge } from "@/components/StatusBadge/StatusBadge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { brl, formatDateTime, paymentLabels } from "@/lib/format"
import { SaleListInterface } from "@/types/types"

interface Props {
  sales: SaleListInterface[]
  deleteSaleRequest: (id: number) => Promise<void> | void
  selection: Selection
}

export const TableSales = ({ sales, deleteSaleRequest, selection }: Props) => (
  <Table>
    <TableHeader>
      <TableRow>
        <SelectAllHead selection={selection} />
        <TableHead className="w-20">Nº</TableHead>
        <TableHead>Cliente</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Pagamento</TableHead>
        <TableHead className="text-right">Itens</TableHead>
        <TableHead className="text-right">Total</TableHead>
        <TableHead>Criada em</TableHead>
        <TableHead className="w-32 text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {sales.map((sale) => (
        <TableRow
          key={sale.id}
          data-state={
            selection.selected.includes(sale.id) ? "selected" : undefined
          }
        >
          <SelectRowCell
            selection={selection}
            id={sale.id}
            label={`venda ${sale.id}`}
            disabled={!!sale.finalDate}
          />
          <TableCell className="font-mono text-muted-foreground">
            {sale.id}
          </TableCell>
          <TableCell className="text-lg font-semibold">
            {sale.Customer?.name ?? (
              <span className="font-normal text-muted-foreground">
                Venda avulsa
              </span>
            )}
          </TableCell>
          <TableCell>
            <StatusBadge closed={!!sale.finalDate} />
          </TableCell>
          <TableCell>
            {sale.paymentMethod
              ? (paymentLabels[sale.paymentMethod] ?? sale.paymentMethod)
              : "-"}
          </TableCell>
          <TableCell className="text-right font-mono">
            {sale.numberItems || "-"}
          </TableCell>
          <TableCell className="text-right font-mono text-lg font-semibold">
            {brl(sale.totalPrice)}
          </TableCell>
          <TableCell className="font-mono text-muted-foreground">
            {formatDateTime(sale.createdAt)}
          </TableCell>
          <TableCell>
            <div className="flex justify-end gap-1">
              {!sale.finalDate && (
                <>
                  <RowLink
                    href={`/sale/${sale.id}`}
                    label={`Continuar venda ${sale.id}`}
                  >
                    <ArrowRightIcon />
                  </RowLink>
                  <DeleteButton onConfirm={() => deleteSaleRequest(sale.id)} />
                </>
              )}
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)
