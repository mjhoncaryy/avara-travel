"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import type { FAQ } from "@/data/faqs";
import { quickEase } from "@/lib/motion";

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-mist border-y border-mist">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={faq.question}>
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-navy transition hover:text-ocean"
            >
              {faq.question}
              <Plus
                className={`h-5 w-5 shrink-0 text-sunset transition duration-300 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: quickEase }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-6 leading-7 text-muted">{faq.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
