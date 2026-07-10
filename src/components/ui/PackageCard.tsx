"use client";

import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { TravelPackage } from "@/data/packages";

export function PackageCard({
  travelPackage,
  onSelect,
}: {
  travelPackage: TravelPackage;
  onSelect: (travelPackage: TravelPackage) => void;
}) {
  return (
    <article className="group overflow-hidden rounded-card border border-mist bg-white shadow-[0_20px_60px_rgba(7,26,45,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-soft">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={travelPackage.image}
          alt={travelPackage.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="mb-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
            {travelPackage.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
            {travelPackage.duration}
          </span>
        </div>
        <h3 className="font-heading text-3xl tracking-[-0.035em] text-navy">
          {travelPackage.title}
        </h3>
        <ul className="mt-5 space-y-2 text-sm text-muted">
          {travelPackage.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sunset" />
              {highlight}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-mist pt-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">From</p>
            <p className="text-2xl font-bold text-navy">{travelPackage.price}</p>
          </div>
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => onSelect(travelPackage)}
            className="group/button inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-ocean focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            See details
            <ArrowRight className="h-4 w-4 transition group-hover/button:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
