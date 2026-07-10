import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const rotations = ["-rotate-2", "rotate-1", "-rotate-1"];

export function TestimonialsSection() {
  return (
    <section className="section-padding overflow-hidden bg-sand" aria-labelledby="testimonials-title">
      <div className="container-shell">
        <Reveal>
          <SectionLabel number="07">Postcards</SectionLabel>
          <h2 id="testimonials-title" className="max-w-3xl font-heading text-5xl leading-[1.02] tracking-[-0.055em] text-navy md:text-6xl">
            Notes from quieter journeys.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.label} delay={index * 0.08}>
              <article
                className={cn(
                  "group relative min-h-[22rem] rounded-[1.6rem] border border-navy/8 bg-[#fffaf0] p-7 shadow-[0_26px_70px_rgba(7,26,45,0.08)] transition duration-300 hover:rotate-0 hover:-translate-y-2",
                  rotations[index],
                )}
              >
                <div className="absolute right-6 top-6 rounded-xl border border-navy/10 px-3 py-2 text-[0.62rem] font-black uppercase tracking-[0.18em] text-ocean">
                  {testimonial.label}
                </div>
                <div className="mb-12 h-16 w-24 rounded-xl bg-gradient-to-br from-ocean/25 via-sand to-sunset/30" />
                <blockquote className="font-heading text-2xl leading-snug tracking-[-0.035em] text-navy">
                  “{testimonial.quote}”
                </blockquote>
                <footer className="mt-8 border-t border-navy/10 pt-5">
                  <p className="font-bold text-navy">{testimonial.author}</p>
                  <p className="mt-1 text-sm text-muted">{testimonial.trip}</p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
