import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ProfileCustomer } from "../ProfileCustomer"

const customer = {
  id: 1,
  name: "Victor",
  sex: "M",
  birthDate: new Date("2019-12-31T03:00:00Z"),
  rgie: "mg143",
  cpfcnpj: "11122233355",
  createdAt: new Date(2024, 6, 11),
  phone: "3134583332",
  email: "cliente@example.com",
  cep: "33925120",
  address: "rua a",
  number: "12",
  complement: "casa 1",
  neighborhood: "aqui",
  city: "belo",
  state: "mg",
  blocked: true,
  lastBuy: null,
  active: true,
}

describe("ProfileCustomer", () => {
  it("mostra os dados traduzidos e formatados", async () => {
    render(<ProfileCustomer customer={customer as any} />)
    await userEvent.click(screen.getByRole("button", { name: /ver perfil/i }))

    expect(screen.getByText("111.222.333-55")).toBeInTheDocument()
    expect(screen.getByText("(31) 3458-3332")).toBeInTheDocument()
    expect(screen.getByText("33925-120")).toBeInTheDocument()
    expect(screen.getByText("31/12/2019")).toBeInTheDocument()
    expect(screen.getByText("Masculino")).toBeInTheDocument()
    expect(screen.getByText("rua a, 12, casa 1")).toBeInTheDocument()
    expect(screen.getByText("belo - MG")).toBeInTheDocument()
    expect(screen.getByText("Bloqueado")).toBeInTheDocument()
    expect(screen.getByText("Data de nascimento")).toBeInTheDocument()
  })
})
