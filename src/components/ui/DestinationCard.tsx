"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { atmosphericEase } from "@/lib/motion";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: atmosphericEase }}
      className="group relative h-[30rem] min-w-[78vw] overflow-hidden rounded-card bg-navy shadow-soft sm:min-w-[24rem] lg:min-w-[21.5rem]"
    >
      <Image
        src={destination.image}
        alt={`${destination.name}, ${destination.country}`}
        fill
        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 384px, 344px"
        className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/22 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white transition duration-300 group-hover:-translate-y-1.5">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/14 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {destination.country}
        </div>
        <h3 className="font-heading text-4xl leading-none tracking-[-0.04em]">
          {destination.name}
        </h3>
        <p className="mt-3 text-sm text-white/76">{destination.mood}</p>
      </div>
    </motion.article>
  );
}
