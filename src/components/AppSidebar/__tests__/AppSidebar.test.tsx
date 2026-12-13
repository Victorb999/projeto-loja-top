import { fireEvent, render, screen } from "@testing-library/react"
import { AppSidebar } from "../AppSidebar"

const push = jest.fn()
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/customers",
}))

describe("AppSidebar", () => {
  beforeEach(() => push.mockClear())

  it("navega com as teclas de atalho e ignora as outras", () => {
    render(<AppSidebar />)

    fireEvent.keyDown(window, { key: "F3" })
    fireEvent.keyDown(window, { key: "F5" })

    expect(push).toHaveBeenCalledTimes(1)
    expect(push).toHaveBeenCalledWith("/products")
  })

  it("marca a página atual", () => {
    render(<AppSidebar />)

    expect(screen.getByRole("link", { name: /Clientes/ })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("link", { name: /Produtos/ })).not.toHaveAttribute(
      "aria-current"
    )
  })
})
