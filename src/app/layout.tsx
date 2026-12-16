import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TokenTrim by Meterline — Every token accounted for.",
  description:
    "Compare LLM models, uncover hidden API costs, and estimate verifiable savings across your workload.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--tt-bg)] text-[var(--tt-text-primary)]">
        {children}
      </body>
    </html>
  );
}
