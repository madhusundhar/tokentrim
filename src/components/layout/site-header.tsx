"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TokenTrimLogo } from "@/components/brand/token-trim-logo";
import { PageContainer } from "@/components/layout/page-container";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const NAV_LINKS = [
  { href: "#how-it-works", id: "how-it-works", label: "How it works" },
  { href: "#levers", id: "levers", label: "How you save" },
  { href: "#methodology", id: "methodology", label: "Methodology" },
  { href: "#faq", id: "faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }
    const observedIds = ["top", ...NAV_LINKS.map((item) => item.id)];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topVisibleId = visible[0]?.target.id;
        if (topVisibleId === "top") {
          setActiveSectionId("");
        } else if (topVisibleId) {
          setActiveSectionId(topVisibleId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]">
      <PageContainer>
        <div className="flex h-[var(--header-height)] items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <a
              href="#top"
              aria-label="TokenTrim"
              onClick={() => setActiveSectionId("")}
              className="rounded-[var(--radius-sm)] py-1 transition-opacity duration-[var(--duration-fast)] hover:opacity-90"
            >
              <TokenTrimLogo />
            </a>
            <span className="hidden text-xs font-medium text-[var(--foreground-muted)] xl:inline">
              by Meterline
            </span>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 whitespace-nowrap lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSectionId(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-[var(--duration-fast)] ${
                    isActive
                      ? "text-[var(--foreground)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[var(--accent)]"
                      : "text-[var(--foreground-secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <div className="hidden sm:block">
              <ButtonLink href="#starter" size="sm">
                Find my savings
              </ButtonLink>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-primary-nav"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface-interactive)] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </PageContainer>

      {mobileMenuOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-[var(--border)] bg-[var(--background-subtle)] lg:hidden"
        >
          <PageContainer className="py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveSectionId(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--surface)] text-[var(--accent)]"
                        : "text-[var(--foreground-secondary)] hover:bg-[var(--surface-interactive)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 sm:hidden">
                <ButtonLink
                  href="#starter"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Find my savings
                </ButtonLink>
              </div>
            </nav>
          </PageContainer>
        </div>
      )}
    </header>
  );
}
