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
}

export const TableReport = ({ sales }: Props) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead className="w-20">Nº</TableHead>
        <TableHead>Cliente</TableHead>
        <TableHead>Pagamento</TableHead>
        <TableHead>Finalizada em</TableHead>
        <TableHead className="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {sales.map((sale) => (
        <TableRow key={sale.id}>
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
            {sale.paymentMethod
              ? (paymentLabels[sale.paymentMethod] ?? sale.paymentMethod)
              : "-"}
          </TableCell>
          <TableCell className="font-mono text-muted-foreground">
            {formatDateTime(sale.finalDate)}
          </TableCell>
          <TableCell className="text-right font-mono text-lg font-semibold">
            {brl(sale.totalPrice)}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)
