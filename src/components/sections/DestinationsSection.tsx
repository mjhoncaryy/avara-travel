import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function DestinationsSection() {
  return (
    <section id="destinations" className="section-padding overflow-hidden bg-cloud" aria-labelledby="destinations-title">
      <ScrollStack>
        <div className="container-shell">
          <Reveal>
            <SectionLabel number="02">Destinations</SectionLabel>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 id="destinations-title" className="max-w-2xl font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
                Destinations that feel less ordinary.
              </h2>
              <p className="max-w-sm leading-7 text-muted">
                Image-led escapes selected for mood, rhythm, and a sense of arrival.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 flex snap-x gap-5 overflow-x-auto px-5 pb-6 no-scrollbar sm:px-[max(2.5rem,calc((100vw-1240px)/2))]">
          {destinations.map((destination) => (
            <div key={destination.name} className="snap-start">
              <DestinationCard destination={destination} />
            </div>
          ))}
        </div>
      </ScrollStack>
    </section>
  );
}
