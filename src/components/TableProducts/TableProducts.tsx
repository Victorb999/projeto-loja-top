"use client"
import { Pencil1Icon } from "@radix-ui/react-icons"

import { DeleteButton } from "@/components/DeleteButton/DeleteButton"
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
import { ProductRow } from "@/hooks/useProduct"
import { brl } from "@/lib/format"
import { cn } from "@/lib/utils"

interface Props {
  products: ProductRow[]
  deleteProductRequest: (id: number) => Promise<void>
  selection: Selection
}

// Share of the sale price that is profit.
const margin = (product: ProductRow) => {
  const price = Number(product.price)
  return price > 0 ? ((price - Number(product.priceSpend)) / price) * 100 : null
}

export const TableProducts = ({
  products,
  deleteProductRequest,
  selection,
}: Props) => (
  <Table>
    <TableHeader>
      <TableRow>
        <SelectAllHead selection={selection} />
        <TableHead className="w-20">Código</TableHead>
        <TableHead>Nome</TableHead>
        <TableHead>Código de barras</TableHead>
        <TableHead className="text-right">Custo</TableHead>
        <TableHead className="text-right">Preço</TableHead>
        <TableHead className="text-right">Margem</TableHead>
        <TableHead className="w-32 text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {products.map((product) => {
        const percent = margin(product)
        return (
          <TableRow
            key={product.id}
            data-state={
              selection.selected.includes(product.id) ? "selected" : undefined
            }
          >
            <SelectRowCell
              selection={selection}
              id={product.id}
              label={product.name}
            />
            <TableCell className="font-mono text-muted-foreground">
              {product.id}
            </TableCell>
            <TableCell className="text-lg font-semibold">
              {product.name}
            </TableCell>
            <TableCell className="font-mono text-muted-foreground">
              {product.codeBar || "-"}
            </TableCell>
            <TableCell className="text-right font-mono text-muted-foreground">
              {brl(product.priceSpend)}
            </TableCell>
            <TableCell className="text-right font-mono text-lg font-semibold">
              {brl(product.price)}
            </TableCell>
            <TableCell className="text-right">
              {percent === null ? (
                "-"
              ) : (
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 font-mono text-sm font-semibold",
                    percent < 0
                      ? "bg-destructive/20 text-rose-300"
                      : percent < 20
                        ? "bg-warning/15 text-warning"
                        : "bg-success/15 text-success"
                  )}
                >
                  {percent.toFixed(0)}%
                </span>
              )}
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-1">
                <RowLink
                  href={`/product/${product.id}`}
                  label={`Editar ${product.name}`}
                >
                  <Pencil1Icon />
                </RowLink>
                <DeleteButton
                  onConfirm={() => deleteProductRequest(product.id)}
                />
              </div>
            </TableCell>
          </TableRow>
        )
      })}
    </TableBody>
  </Table>
)
