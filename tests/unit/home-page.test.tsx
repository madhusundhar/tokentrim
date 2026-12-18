import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("Landing page structure, copy, and semantics", () => {
  it("renders accessible landmarks, updated customer copy, and brand tagline", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /Skip to main content/i })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Know what your AI really costs\./i,
      }),
    ).toBeInTheDocument();

    const primaryCtas = screen.getAllByRole("link", { name: /Find my savings/i });
    expect(primaryCtas.length).toBeGreaterThanOrEqual(1);
    expect(primaryCtas[0]).toHaveAttribute("href", "#starter");

    expect(screen.getByRole("button", { name: /Try a demo/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Every token accounted for\./i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Illustrative rates").length).toBeGreaterThanOrEqual(1);
  });

  it("contains zero internal engineering or development-phase terminology", () => {
    const { container } = render(<Home />);
    const renderedText = container.textContent ?? "";

    expect(renderedText).not.toMatch(/\bphase\s*\d+/i);
    expect(renderedText).not.toMatch(/\bphases\s*\d+/i);
    expect(renderedText).not.toMatch(/roadmap status/i);
    expect(renderedText).not.toMatch(/domain schema/i);
    expect(renderedText).not.toMatch(/workload\.json/i);
    expect(renderedText).not.toMatch(/eligibility_filter/i);
    expect(renderedText).not.toMatch(/attribution_waterfall/i);
    expect(renderedText).not.toMatch(/scheduled for/i);
    expect(renderedText).not.toMatch(/NaN|Infinity/);
  });
});
