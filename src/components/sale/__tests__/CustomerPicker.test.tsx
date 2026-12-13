import { fireEvent, render, screen } from "@testing-library/react"
import { CustomerPicker } from "../CustomerPicker"

const customers = [
  { id: 1, name: "Victor", cpfcnpj: "11122233355", phone: "11999990000" },
  { id: 2, name: "Ana", cpfcnpj: "22233344466", phone: "11888880000" },
] as any

const setup = () => {
  const onPick = jest.fn()
  render(
    <CustomerPicker
      open
      onOpenChange={jest.fn()}
      customers={customers}
      onPick={onPick}
    />
  )
  const input = screen.getByRole("combobox")
  return { onPick, input }
}

describe("CustomerPicker", () => {
  it("Enter sem digitar nada escolhe venda avulsa", () => {
    const { onPick, input } = setup()

    fireEvent.keyDown(input, { key: "Enter" })

    expect(onPick).toHaveBeenCalledWith(null)
  })

  it("ao digitar, Enter escolhe o primeiro cliente encontrado", () => {
    const { onPick, input } = setup()

    fireEvent.change(input, { target: { value: "vic" } })
    fireEvent.keyDown(input, { key: "Enter" })

    expect(onPick).toHaveBeenCalledWith(customers[0])
  })

  it("sem resultado, Enter continua em venda avulsa", () => {
    const { onPick, input } = setup()

    fireEvent.change(input, { target: { value: "zzz" } })
    fireEvent.keyDown(input, { key: "Enter" })

    expect(onPick).toHaveBeenCalledWith(null)
  })
})
