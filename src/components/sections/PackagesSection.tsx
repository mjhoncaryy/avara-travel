"use client";

import { packages, type TravelPackage } from "@/data/packages";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function PackagesSection({ onSelect }: { onSelect: (travelPackage: TravelPackage) => void }) {
  return (
    <section id="packages" className="section-padding bg-sand" aria-labelledby="packages-title">
      <div className="container-shell">
        <Reveal>
          <SectionLabel number="04">Packages</SectionLabel>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="packages-title" className="max-w-2xl font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
              Packages with rhythm, not rush.
            </h2>
            <p className="max-w-sm leading-7 text-charcoal/70">
              Informative enough to compare, quiet enough to preserve the editorial feel.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((travelPackage, index) => (
            <Reveal key={travelPackage.title} delay={index * 0.08}>
              <PackageCard travelPackage={travelPackage} onSelect={onSelect} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
