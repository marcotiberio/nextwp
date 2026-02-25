"use client";

import { useState } from "react";
import clsx from "clsx";
import type { BlockAccordionData } from "@/lib/wordpress/types";

type BlockAccordionProps = BlockAccordionData;

export function BlockAccordion({
  heading,
  items,
  theme = "light",
}: BlockAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isDark = theme === "dark";

  return (
    <section
      className={clsx(
        "py-lg",
        isDark ? "bg-black text-white" : "bg-white text-black"
      )}
    >
      <div className="mx-auto max-w-3xl px-sm desktop:px-md">
        {heading && (
          <h2 className="mb-md text-3xl font-bold desktop:text-4xl">
            {heading}
          </h2>
        )}

        <div className="flex flex-col">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={clsx(
                  "border-b",
                  isDark ? "border-gray-700" : "border-gray-200"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between py-sm text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-medium">{item.title}</span>
                  <span
                    className={clsx(
                      "ml-sm text-2xl transition-transform",
                      isOpen && "rotate-45"
                    )}
                  >
                    +
                  </span>
                </button>

                <div
                  className={clsx(
                    "overflow-hidden transition-all",
                    isOpen ? "max-h-[2000px] pb-sm" : "max-h-0"
                  )}
                >
                  <div
                    className={clsx(
                      "prose max-w-none",
                      isDark && "prose-invert"
                    )}
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
