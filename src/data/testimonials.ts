export type Testimonial = {
  quote: string;
  author: string;
  trip: string;
  label: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "It felt planned without feeling scheduled. We had space to breathe, but never felt lost.",
    author: "Clara and Dimas",
    trip: "Komodo Slow Sail",
    label: "POSTCARD 01",
  },
  {
    quote:
      "The route was quiet, intentional, and full of small details we would never have found ourselves.",
    author: "Maya L.",
    trip: "Bali Quiet North",
    label: "POSTCARD 02",
  },
  {
    quote:
      "Avara made Kyoto feel personal. No rush, no checklist energy, just beautifully paced days.",
    author: "Nathan and Sora",
    trip: "Kyoto Autumn Route",
    label: "POSTCARD 03",
  },
];
