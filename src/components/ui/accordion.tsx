"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  defaultOpenIds?: readonly string[];
}

export function Accordion({ items, defaultOpenIds = [] }: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);

  const toggleItem = (id: string) => {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[var(--foreground)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--accent)] sm:py-5 sm:text-base cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[var(--foreground-muted)] transition-transform duration-[var(--duration-normal)] ease-[var(--ease-standard)] ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-[var(--foreground-secondary)] sm:text-[15px]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
