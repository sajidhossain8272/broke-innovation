"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItem[];
  storageKey?: string;
};

export function Accordion({ items, storageKey = "broke-faq-open" }: AccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number>(0);

  useEffect(() => {
    const storedValue = window.localStorage.getItem(storageKey);
    if (storedValue === null) return;

    const parsedValue = Number.parseInt(storedValue, 10);
    if (!Number.isNaN(parsedValue) && parsedValue >= 0 && parsedValue < items.length) {
      setOpenIndex(parsedValue);
    }
  }, [items.length, storageKey]);

  function updateOpenIndex(index: number) {
    setOpenIndex(index);
    window.localStorage.setItem(storageKey, String(index));
  }

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card">
      {items.map((item, index) => {
        const open = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => updateOpenIndex(index)}
                className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-base font-semibold text-white transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:px-6"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-primary",
                    open && "rotate-180 text-primary",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-muted-foreground md:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
