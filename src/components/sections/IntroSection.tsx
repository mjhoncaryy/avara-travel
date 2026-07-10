import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const points = [
  "Handpicked stays, not random hotels.",
  "Flexible routes designed around mood and season.",
  "Local experiences without tourist-trap pacing.",
];

export function IntroSection() {
  return (
    <section className="section-padding bg-cloud" aria-labelledby="intro-title">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <Reveal>
          <SectionLabel number="01">Philosophy</SectionLabel>
          <h2 id="intro-title" className="max-w-xl font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
            Travel, but slower. Planned, but not crowded.
          </h2>
        </Reveal>
        <div>
          <Reveal>
            <p className="text-xl leading-9 text-charcoal/78">
              We design routes that leave room for attention: mornings that do not feel rushed, stays chosen for atmosphere, and days shaped around place rather than pressure.
            </p>
          </Reveal>
          <div className="mt-10 space-y-6">
            {points.map((point, index) => (
              <Reveal key={point} delay={index * 0.08}>
                <div className="flex gap-5 border-t border-mist pt-6">
                  <span className="font-heading text-4xl leading-none text-sunset/80">0{index + 1}</span>
                  <p className="text-lg font-semibold text-navy">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
