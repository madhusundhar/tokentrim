import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { FaqSection } from "@/features/landing/faq-section";
import { HeroSection } from "@/features/landing/hero-section";
import { OptimizationTechniques } from "@/features/landing/optimization-techniques";
import { WorkloadStarter } from "@/features/landing/workload-starter";

describe("HeroSection, CostExplorer & TokenFlow interactions", () => {
  it("renders synchronized $480 baseline, 50/50 cost share, 80/20 token share, and scales to $960 and $0", () => {
    render(<HeroSection />);

    const monthlyTotal = screen.getByTestId("explorer-monthly-total");
    const inputShare = screen.getByTestId("token-flow-input-share");
    const outputShare = screen.getByTestId("token-flow-output-share");

    expect(monthlyTotal).toHaveTextContent("$480/mo");
    expect(screen.getByText("$5,760 / yr at flat volume")).toBeInTheDocument();

    // Default mode: Cost distribution -> 50% / 50%
    const costBtn = screen.getByRole("button", { name: "Cost distribution" });
    const tokenBtn = screen.getByRole("button", { name: "Token distribution" });
    expect(costBtn).toHaveAttribute("aria-pressed", "true");
    expect(tokenBtn).toHaveAttribute("aria-pressed", "false");
    expect(inputShare).toHaveTextContent("50%");
    expect(outputShare).toHaveTextContent("50%");
    expect(screen.getByText("Share of monthly cost")).toBeInTheDocument();
    expect(screen.getByText("Total: $480/mo")).toBeInTheDocument();

    // Switch to Token distribution -> 80% / 20%
    fireEvent.click(tokenBtn);
    expect(tokenBtn).toHaveAttribute("aria-pressed", "true");
    expect(costBtn).toHaveAttribute("aria-pressed", "false");
    expect(inputShare).toHaveTextContent("80%");
    expect(outputShare).toHaveTextContent("20%");
    expect(screen.getByText("Share of monthly tokens")).toBeInTheDocument();
    expect(screen.getByText("Total: 150M tokens")).toBeInTheDocument();

    // Update monthly requests to 200,000 -> $960/mo & 300M tokens
    const requestInput = screen.getByRole("spinbutton", { name: "Monthly requests" });
    expect(requestInput).toHaveValue("100,000");
    fireEvent.focus(requestInput);
    expect(requestInput).toHaveValue("100000");
    fireEvent.change(requestInput, { target: { value: "200000" } });
    fireEvent.blur(requestInput);
    expect(requestInput).toHaveValue("200,000");
    expect(monthlyTotal).toHaveTextContent("$960/mo");
    expect(screen.getByText("Total: 300M tokens")).toBeInTheDocument();

    // Switch back to Cost distribution -> Total: $960/mo
    fireEvent.click(costBtn);
    expect(screen.getByText("Total: $960/mo")).toBeInTheDocument();

    // Zero volume via slider -> $0/mo, 0% / 0% in both modes without NaN
    const slider = screen.getByRole("slider", { name: /Monthly requests slider/i });
    fireEvent.change(slider, { target: { value: "0" } });
    expect(monthlyTotal).toHaveTextContent("$0/mo");
    expect(inputShare).toHaveTextContent("0%");
    expect(outputShare).toHaveTextContent("0%");
    expect(screen.getByText("Total: $0/mo")).toBeInTheDocument();

    fireEvent.click(tokenBtn);
    expect(inputShare).toHaveTextContent("0%");
    expect(outputShare).toHaveTextContent("0%");
    expect(screen.getByText("Total: 0 tokens")).toBeInTheDocument();

    // Reset restores 100,000 & $480/mo
    const resetButton = screen.getByRole("button", {
      name: /Reset illustrative monthly requests to 100,000/i,
    });
    expect(resetButton).not.toBeDisabled();
    fireEvent.click(resetButton);
    expect(monthlyTotal).toHaveTextContent("$480/mo");
    expect(requestInput).toHaveValue("100,000");
    expect(resetButton).toBeDisabled();
  });

  it("supports keyboard ArrowUp stepping, clamps oversized values, and focuses input on demo CTA", () => {
    render(<HeroSection />);

    const demoBtn = screen.getByRole("button", { name: /Try a demo/i });
    const requestInput = screen.getByRole("spinbutton", { name: "Monthly requests" });
    fireEvent.click(demoBtn);
    expect(requestInput).toHaveFocus();

    fireEvent.keyDown(requestInput, { key: "ArrowUp" });
    expect(screen.getByTestId("explorer-monthly-total")).toHaveTextContent("$484.80/mo");

    fireEvent.change(requestInput, { target: { value: "999999999" } });
    fireEvent.blur(requestInput);
    expect(requestInput).toHaveValue("10,000,000");
  });
});

describe("WorkloadStarter validation & insight", () => {
  it("formats integers at rest, updates baseline cost, and rejects negative input cleanly", () => {
    render(<WorkloadStarter />);

    const requestsInput = screen.getByLabelText("Monthly requests");
    expect(requestsInput).toHaveValue("100,000");
    expect(screen.getByTestId("starter-monthly-total")).toHaveTextContent("$480/mo");

    fireEvent.change(requestsInput, { target: { value: "-50" } });
    expect(screen.getByRole("alert")).toHaveTextContent(/cannot be less than 0/i);
    expect(
      screen.getByText(/Enter valid whole numbers within documented limits/i),
    ).toBeInTheDocument();
  });
});

describe("OptimizationTechniques keyboard & tab switching", () => {
  it("switches active technique panel via clicks and arrow/home/end keys", () => {
    render(<OptimizationTechniques />);

    const modelTab = screen.getByRole("tab", { name: /Model selection/i });
    const cachingTab = screen.getByRole("tab", { name: /Prompt caching/i });
    const committedTab = screen.getByRole("tab", { name: /Committed capacity/i });

    expect(modelTab).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(modelTab, { key: "ArrowDown" });
    expect(cachingTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Avoid paying full input price for identical system instructions/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(cachingTab, { key: "End" });
    expect(committedTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Evaluate Meterline's 20% committed-use discount/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(committedTab, { key: "Home" });
    expect(modelTab).toHaveAttribute("aria-selected", "true");
  });
});

describe("FaqSection accordion interaction", () => {
  it("toggles FAQ panels open and closed with accessible expanded state", () => {
    render(<FaqSection />);

    const dataTrigger = screen.getByRole("button", { name: /Is my data stored\?/i });
    const accuracyTrigger = screen.getByRole("button", { name: /How accurate is this\?/i });

    expect(dataTrigger).toHaveAttribute("aria-expanded", "true");
    expect(accuracyTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(accuracyTrigger);
    expect(accuracyTrigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(dataTrigger);
    expect(dataTrigger).toHaveAttribute("aria-expanded", "false");
  });
});

describe("ThemeToggle persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = "dark";
  });

  it("switches between dark, light, and system themes and persists preference", () => {
    render(<ThemeToggle />);

    const lightBtn = screen.getByRole("button", { name: "Light theme" });
    const systemBtn = screen.getByRole("button", { name: "System theme" });
    const darkBtn = screen.getByRole("button", { name: "Dark theme" });

    fireEvent.click(lightBtn);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem("tokentrim-theme")).toBe("light");
    expect(lightBtn).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(systemBtn);
    expect(window.localStorage.getItem("tokentrim-theme")).toBe("system");
    expect(systemBtn).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(darkBtn);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("tokentrim-theme")).toBe("dark");
  });
});
