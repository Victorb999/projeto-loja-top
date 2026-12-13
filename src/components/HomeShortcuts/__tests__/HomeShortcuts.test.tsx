import { fireEvent, render, screen } from "@testing-library/react"
import { HomeShortcuts } from "../HomeShortcuts"

const push = jest.fn()
jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

describe("HomeShortcuts", () => {
  it("navega com as teclas de atalho e ignora as outras", () => {
    render(<HomeShortcuts />)

    fireEvent.keyDown(window, { key: "F2" })
    fireEvent.keyDown(window, { key: "F5" })

    expect(push).toHaveBeenCalledTimes(1)
    expect(push).toHaveBeenCalledWith("/customers")
    expect(screen.getByRole("link", { name: /Clientes/ })).toHaveAttribute(
      "href",
      "/customers"
    )
  })
})
