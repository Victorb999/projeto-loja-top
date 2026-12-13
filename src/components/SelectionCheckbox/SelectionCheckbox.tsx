"use client"
import { Checkbox } from "@/components/ui/checkbox"
import { TableCell, TableHead } from "@/components/ui/table"
import { useSelection } from "@/hooks/useSelection"

export type Selection = ReturnType<typeof useSelection>

export const SelectAllHead = ({ selection }: { selection: Selection }) => (
  <TableHead className="w-10">
    <Checkbox
      aria-label="Selecionar todos"
      checked={selection.allSelected}
      onCheckedChange={selection.toggleAll}
      className="border-white data-[state=checked]:bg-white data-[state=checked]:text-purple-600"
    />
  </TableHead>
)

interface RowProps {
  selection: Selection
  id: number
  label: string
  disabled?: boolean
}

export const SelectRowCell = ({ selection, id, label, disabled }: RowProps) => (
  <TableCell className="w-10">
    <Checkbox
      aria-label={`Selecionar ${label}`}
      checked={selection.selected.includes(id)}
      onCheckedChange={() => selection.toggle(id)}
      disabled={disabled}
    />
  </TableCell>
)
