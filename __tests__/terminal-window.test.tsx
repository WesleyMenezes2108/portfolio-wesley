import { render, screen } from "@testing-library/react"
import { TerminalWindow } from "@/components/ui/terminal-window"

describe("TerminalWindow", () => {
  it("renders children", () => {
    render(<TerminalWindow title="test.ts">Hello World</TerminalWindow>)
    expect(screen.getByText("Hello World")).toBeInTheDocument()
  })

  it("renders title in the header", () => {
    render(<TerminalWindow title="~/test/file.ts">Content</TerminalWindow>)
    expect(screen.getByText("~/test/file.ts")).toBeInTheDocument()
  })

  it("renders window control dots", () => {
    const { container } = render(<TerminalWindow title="test.ts">Content</TerminalWindow>)
    const dots = container.querySelectorAll(".window-dot")
    expect(dots).toHaveLength(3)
  })

  it("shows empty state with no children", () => {
    const { container } = render(<TerminalWindow title="empty.ts" />)
    expect(container.querySelector(".terminal-window")).toBeInTheDocument()
  })
})
