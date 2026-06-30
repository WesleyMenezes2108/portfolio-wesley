import { render, screen } from "@testing-library/react"
import { Badge } from "@/components/ui/badge"

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>Test Badge</Badge>)
    expect(screen.getByText("Test Badge")).toBeInTheDocument()
  })

  it("applies default variant styles", () => {
    const { container } = render(<Badge>Default</Badge>)
    expect(container.firstChild).toHaveClass("border-border")
  })

  it("applies secondary variant", () => {
    const { container } = render(<Badge variant="secondary">Secondary</Badge>)
    expect(container.firstChild).toHaveClass("border-secondary/30")
  })

  it("applies custom className", () => {
    const { container } = render(<Badge className="custom-class">Custom</Badge>)
    expect(container.firstChild).toHaveClass("custom-class")
  })
})
