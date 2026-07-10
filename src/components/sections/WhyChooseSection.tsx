"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { SectionLabel } from "@/components/ui/SectionLabel";

const reasons = [
  {
    title: "Designed routes, not copied itineraries",
    text: "Every route is shaped around season, stay quality, transfer rhythm, and the energy of the destination.",
  },
  {
    title: "Local partners with verified experiences",
    text: "We prioritize hosts and guides who add context, not noise, to the places you visit.",
  },
  {
    title: "Clear pricing before you book",
    text: "Package previews surface duration, highlights, and starting price without hiding the essentials.",
  },
  {
    title: "Human-paced travel, not rushed schedules",
    text: "Enough structure to feel supported; enough open space to let the destination breathe.",
  },
];

export function WhyChooseSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding bg-cloud" aria-labelledby="why-title">
      <ScrollStack intensity={0.65}>
        <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionLabel number="06">Why Avara</SectionLabel>
            <h2 id="why-title" className="font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
              Designed for travelers who care about the details.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-muted">
              Trust is built through pacing, transparency, and choices that feel considered before the trip begins.
            </p>
          </Reveal>

          <div className="border-y border-mist">
            {reasons.map((reason, index) => {
              const isActive = active === index;
              return (
                <article
                  key={reason.title}
                  onMouseEnter={() => setActive(index)}
                  className="group border-b border-mist py-6 last:border-b-0"
                >
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={() => setActive(index)}
                    className="grid w-full gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:grid-cols-[6rem_1fr] sm:items-start"
                    aria-expanded={isActive}
                    aria-controls={`why-panel-${index}`}
                  >
                    <span className="font-heading text-5xl leading-none text-navy/12 transition group-hover:text-sunset/70">
                      0{index + 1}
                    </span>
                    <span className="text-xl font-bold text-navy transition group-hover:text-ocean">
                      {reason.title}
                    </span>
                  </button>
                  <motion.div
                    id={`why-panel-${index}`}
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden sm:ml-24"
                  >
                    <p className="pt-3 leading-7 text-muted">{reason.text}</p>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </ScrollStack>
    </section>
  );
}
