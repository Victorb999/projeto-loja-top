import { useState } from "react"

// Tracks checked row ids. `ids` are the rows that can be selected right now.
export const useSelection = (ids: number[]) => {
  const [checked, setChecked] = useState<number[]>([])
  const selected = checked.filter((id) => ids.includes(id))
  const allSelected = ids.length > 0 && selected.length === ids.length

  const toggle = (id: number) =>
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )

  const toggleAll = () => setChecked(allSelected ? [] : ids)

  return { selected, allSelected, toggle, toggleAll }
}
