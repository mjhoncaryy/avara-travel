import { experiences } from "@/data/experiences";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ExperiencesSection() {
  return (
    <section id="experiences" className="section-padding bg-cloud" aria-labelledby="experiences-title">
      <ScrollStack intensity={0.75}>
        <div className="container-shell">
          <Reveal>
            <SectionLabel number="03">Experiences</SectionLabel>
            <h2 id="experiences-title" className="max-w-3xl font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
              Choose a mood, not just a destination.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-6">
            {experiences.map((experience, index) => (
              <Reveal
                key={experience.title}
                delay={index * 0.05}
                className={experience.size === "large" ? "md:col-span-3" : "md:col-span-2"}
              >
                <ExperienceCard experience={experience} />
              </Reveal>
            ))}
          </div>
        </div>
      </ScrollStack>
    </section>
  );
}
