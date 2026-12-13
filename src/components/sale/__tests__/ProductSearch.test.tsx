import { fireEvent, render, screen } from "@testing-library/react"
import { ProductSearch, parseQuery } from "../ProductSearch"

const products = [
  { id: 1, name: "Camiseta básica", price: "19.90", codeBar: "7891000" },
  { id: 2, name: "Calça jeans", price: "99.90", codeBar: "7892000" },
  { id: 3, name: "Boné preto", price: "29.90", codeBar: "7893000" },
] as any

const setup = () => {
  const onAdd = jest.fn()
  render(<ProductSearch products={products} onAdd={onAdd} />)
  const input = screen.getByRole("combobox")
  const type = (value: string) => fireEvent.change(input, { target: { value } })
  const press = (key: string) => fireEvent.keyDown(input, { key })
  return { onAdd, input, type, press }
}

describe("ProductSearch", () => {
  it("lê a quantidade antes do asterisco", () => {
    expect(parseQuery("3*camiseta")).toEqual({ quantity: 3, term: "camiseta" })
    expect(parseQuery("camiseta")).toEqual({ quantity: 1, term: "camiseta" })
    expect(parseQuery("0*bone")).toEqual({ quantity: 1, term: "bone" })
  })

  it("busca sem acento e adiciona com a quantidade ao apertar Enter", () => {
    const { onAdd, input, type, press } = setup()

    type("2*bone")
    press("Enter")

    expect(onAdd).toHaveBeenCalledWith(products[2], 2)
    expect(input).toHaveValue("")
  })

  it("navega pelos resultados com as setas", () => {
    const { onAdd, type, press } = setup()

    type("ca") // Camiseta, Calça
    press("ArrowDown")
    press("Enter")

    expect(onAdd).toHaveBeenCalledWith(products[1], 1)
  })

  it("código de barras exato entra direto", () => {
    const { onAdd, type, press } = setup()

    type("7893000")
    press("Enter")

    expect(onAdd).toHaveBeenCalledWith(products[2], 1)
  })

  it("com a busca vazia, repassa as teclas para o carrinho", () => {
    const onAdd = jest.fn()
    const onIdleKey = jest.fn()
    render(
      <ProductSearch products={products} onAdd={onAdd} onIdleKey={onIdleKey} />
    )

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "+" })

    expect(onIdleKey).toHaveBeenCalled()
    expect(onAdd).not.toHaveBeenCalled()
  })
})
