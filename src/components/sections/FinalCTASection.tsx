"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { AuthMode } from "@/components/ui/AuthModal";

export function FinalCTASection({ onAuth }: { onAuth: (mode: AuthMode) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : -28, reduceMotion ? 0 : 34]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy py-28 text-white md:py-36" aria-labelledby="final-cta-title">
      <motion.div style={{ y }} className="absolute inset-0 -z-20 scale-110">
        <Image src={images.cta} alt="Mountain road at golden hour" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-navy/72" />
      <div className="container-shell text-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/64">Create the next chapter</p>
          <h2 id="final-cta-title" className="mx-auto mt-5 max-w-4xl font-heading text-5xl leading-[1.02] tracking-[-0.06em] md:text-7xl">
            Your next escape should feel intentional.
          </h2>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#destinations">Explore Destinations</Button>
            <Button type="button" variant="secondary" onClick={() => onAuth("register")}>
              Create Trip Preview
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
