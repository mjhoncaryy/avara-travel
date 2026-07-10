"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { TravelPackage } from "@/data/packages";
import { modalMotion } from "@/lib/motion";
import { Button } from "./Button";

export function PackageModal({
  travelPackage,
  onClose,
  onReserve,
}: {
  travelPackage: TravelPackage | null;
  onClose: () => void;
  onReserve: () => void;
}) {
  useEffect(() => {
    if (!travelPackage) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [travelPackage, onClose]);

  return (
    <AnimatePresence>
      {travelPackage ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-navy/64 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            className="grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-cloud shadow-2xl md:grid-cols-[1.05fr_0.95fr]"
            {...modalMotion}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="relative min-h-[20rem] md:min-h-[34rem]">
              <Image
                src={travelPackage.image}
                alt={travelPackage.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/72 to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-2xl bg-white/14 px-4 py-3 text-white backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">From</p>
                <p className="text-3xl font-bold">{travelPackage.price}</p>
              </div>
            </div>
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">
                    {travelPackage.duration}
                  </p>
                  <h2
                    id="package-modal-title"
                    className="mt-3 font-heading text-4xl tracking-[-0.04em] text-navy sm:text-5xl"
                  >
                    {travelPackage.title}
                  </h2>
                  <p className="mt-3 text-muted">{travelPackage.location}</p>
                </div>
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={onClose}
                  aria-label="Close package details"
                  className="rounded-full border border-mist bg-white p-3 text-navy transition hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 rounded-3xl border border-mist bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Highlights</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {travelPackage.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-navy"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Itinerary preview</p>
                {travelPackage.itinerary.map((item, index) => (
                  <div key={item} className="flex gap-4 border-t border-mist pt-5 first:border-t-0 first:pt-0">
                    <span className="font-heading text-3xl text-sunset">0{index + 1}</span>
                    <p className="leading-7 text-charcoal">{item}</p>
                  </div>
                ))}
              </div>

              <Button onClick={onReserve} className="mt-8 w-full sm:w-auto">
                Reserve Preview
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
