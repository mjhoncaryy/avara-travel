"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { SectionLabel } from "@/components/ui/SectionLabel";

function ParallaxImage({
  src,
  alt,
  className,
  speed = 1,
}: {
  src: string;
  alt: string;
  className: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 28 * speed, reduceMotion ? 0 : -34 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={`relative overflow-hidden rounded-card ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy/10" />
    </motion.div>
  );
}

export function GallerySection() {
  return (
    <section id="stories" className="section-padding overflow-hidden bg-navy text-white" aria-labelledby="gallery-title">
      <ScrollStack intensity={0.55}>
        <div className="container-shell">
          <Reveal>
            <SectionLabel number="05" className="text-white/70">Stories</SectionLabel>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <h2 id="gallery-title" className="font-heading text-5xl leading-[1.02] tracking-[-0.055em] md:text-6xl">
                The best journeys leave enough silence between moments.
              </h2>
              <p className="max-w-xl leading-8 text-white/64">
                A dark cinematic gallery adds emotional weight: fewer photographs, stronger rhythm, and a quiet editorial quote that turns the page into a travel story.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-12 md:grid-rows-[15rem_11rem_14rem]">
            <ParallaxImage src={images.galleryOne} alt="Warm coastal shoreline" className="min-h-[18rem] md:col-span-7 md:row-span-2 md:min-h-0" speed={0.7} />
            <ParallaxImage src={images.galleryTwo} alt="Mountain lake in soft light" className="min-h-[18rem] md:col-span-5 md:row-span-3 md:min-h-0" speed={1.15} />
            <ParallaxImage src={images.galleryThree} alt="Road through open landscape" className="min-h-[14rem] md:col-span-4 md:min-h-0" speed={0.9} />
            <ParallaxImage src={images.galleryFour} alt="Mediterranean cliff village" className="min-h-[14rem] md:col-span-3 md:min-h-0" speed={1.25} />
            <ParallaxImage src={images.galleryFive} alt="River and local landscape" className="min-h-[14rem] md:col-span-5 md:min-h-0 md:hidden" speed={0.85} />
          </div>
        </div>
      </ScrollStack>
    </section>
  );
}
