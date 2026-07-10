import { images } from "./images";

export type Experience = {
  title: string;
  description: string;
  image: string;
  size: "large" | "small";
};

export const experiences: Experience[] = [
  {
    title: "Island Escapes",
    description: "Warm water, slow mornings, and unhurried coastal days.",
    image: images.rajaAmpat,
    size: "large",
  },
  {
    title: "Mountain Retreats",
    description: "High-altitude quiet, refined lodges, and routes with room to breathe.",
    image: images.alps,
    size: "large",
  },
  {
    title: "Cultural Routes",
    description: "Temples, markets, and neighborhoods paced for real attention.",
    image: images.kyoto,
    size: "small",
  },
  {
    title: "Honeymoon Stays",
    description: "Private corners, soft mornings, and considered details.",
    image: images.santorini,
    size: "small",
  },
  {
    title: "Luxury Weekends",
    description: "Short escapes with polished stays and effortless transfers.",
    image: images.bali,
    size: "small",
  },
  {
    title: "Hidden Local Trails",
    description: "Local texture without tourist-trap pacing or rushed checklists.",
    image: images.galleryFive,
    size: "small",
  },
];
