"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Experience } from "@/data/experiences";
import { atmosphericEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const isLarge = experience.size === "large";

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.32, ease: atmosphericEase }}
      className={cn(
        "group relative overflow-hidden rounded-card bg-navy shadow-soft",
        isLarge ? "min-h-[25rem]" : "min-h-[18rem]",
      )}
    >
      <Image
        src={experience.image}
        alt={experience.title}
        fill
        sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        className="object-cover transition duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
      <div className="absolute left-5 top-5 flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-white/16 text-sm font-bold text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:scale-100 group-hover:opacity-100">
        View
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <div className="mb-5 h-px w-12 bg-sunset" />
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-heading text-3xl leading-none tracking-[-0.035em]">
              {experience.title}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/74">
              {experience.description}
            </p>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-sunset transition group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" />
        </div>
      </div>
    </motion.article>
  );
}
