"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Compass, MapPin } from "lucide-react";
import { useRef } from "react";
import { images } from "@/data/images";
import { atmosphericEase, staggerParent, fadeBlurUp } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const imageScale = reduceMotion ? 1 : undefined;

  return (
    <section
      id="hero"
      ref={ref}
      className="relative isolate flex min-h-[86vh] bg-navy pt-36 pb-20 text-white md:min-h-[100vh] md:pt-44 md:pb-24"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: atmosphericEase }}
          style={{ scale: imageScale }}
        >
          <Image src={images.hero} alt="Cinematic island coastline at sunset" fill priority className="object-cover" />
        </motion.div>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,26,45,0.92)_0%,rgba(7,26,45,0.58)_46%,rgba(14,116,144,0.18)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(249,115,22,0.22),transparent_28%)]" />

      <div className="container-shell grid flex-1 items-center gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20">
        <motion.div variants={staggerParent} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.p variants={fadeBlurUp} className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-white/68">
            Curated journeys
          </motion.p>
          <motion.h1
            variants={fadeBlurUp}
            className="text-balance font-heading text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.1] tracking-[-0.03em]"
          >
            Not just trips. Quietly designed escapes.
          </motion.h1>
          <motion.p variants={fadeBlurUp} className="mt-7 max-w-2xl text-lg leading-8 text-white/76 md:text-xl">
            Avara curates cinematic journeys across islands, mountains, and cities for travelers who care about pace, place, and detail.
          </motion.p>
          <motion.div variants={fadeBlurUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#destinations">Explore Destinations</Button>
            <Button href="#packages" variant="secondary">View Packages</Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: cardY }}
          initial={reduceMotion ? false : { opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.42, ease: atmosphericEase }}
          className="justify-self-center lg:justify-self-end lg:self-end mt-4 lg:mt-0"
        >
          <div className="relative w-full max-w-[22rem] rounded-[2rem] border border-white/18 bg-white/14 p-5 text-white shadow-2xl backdrop-blur-xl lg:max-w-sm">
            <div className="absolute -right-3 -top-3 grid h-12 w-12 place-items-center rounded-full bg-sunset text-white shadow-glow">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/64">Next escape</p>
            <h2 className="mt-4 font-heading text-4xl tracking-[-0.05em]">Komodo Islands</h2>
            <div className="mt-5 flex items-center gap-2 text-sm text-white/72">
              <MapPin className="h-4 w-4 text-sunset" aria-hidden="true" />
              5 days / 4 nights · Private slow sail
            </div>
            <div className="mt-6 flex items-end justify-between border-t border-white/14 pt-5">
              <p className="text-sm text-white/58">from</p>
              <p className="text-3xl font-bold">$620</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/54 md:flex">
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-white/18">
          <motion.span
            className="absolute left-0 top-0 h-5 w-px bg-sunset"
            animate={reduceMotion ? undefined : { y: [0, 48, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>
    </section>
  );
}
