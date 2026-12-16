import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("Home development shell", () => {
  it("renders accessible TokenTrim branding, landmarks, and product overview", () => {
    render(<Home />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /LLM Cost Intelligence & Optimisation Platform/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("TokenTrim")).toBeInTheDocument();
    expect(screen.getByText(/Every token accounted for\./i)).toBeInTheDocument();
  });
});
