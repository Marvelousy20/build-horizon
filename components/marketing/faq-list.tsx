"use client";

import { useId, useState } from "react";
import { faqItems } from "@/lib/content/site";

export function FaqList() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-mist">
      {faqItems.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.question} className="border-b border-mist">
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex min-h-11 w-full items-center justify-between gap-4 py-4 text-left text-[17px]"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true" className="font-mono text-[13px] text-steel">
                  {open ? "Close" : "Open"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="pb-4">
              <p className="max-w-[68ch] text-[15px] leading-6 text-steel">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
