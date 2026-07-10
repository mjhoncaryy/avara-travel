import { images } from "./images";

export type TravelPackage = {
  title: string;
  location: string;
  duration: string;
  price: string;
  image: string;
  highlights: string[];
  itinerary: string[];
};

export const packages: TravelPackage[] = [
  {
    title: "Komodo Slow Sail",
    location: "East Nusa Tenggara",
    duration: "5 days / 4 nights",
    price: "$620",
    image: images.komodo,
    highlights: ["Private boat", "Sunrise hike", "Island hopping"],
    itinerary: [
      "Board a private phinisi and settle into the rhythm of the sea.",
      "Hike Padar before sunrise, then swim quiet coves after breakfast.",
      "Close with reef snorkeling and an unhurried harbor dinner.",
    ],
  },
  {
    title: "Bali Quiet North",
    location: "Bali, Indonesia",
    duration: "4 days / 3 nights",
    price: "$390",
    image: images.bali,
    highlights: ["Waterfalls", "Village stays", "Hidden beaches"],
    itinerary: [
      "Move north into cooler hills, rice terraces, and slow village lanes.",
      "Spend a morning around waterfalls before a coastal sunset transfer.",
      "End with a calm beach day and a locally hosted dinner.",
    ],
  },
  {
    title: "Kyoto Autumn Route",
    location: "Kyoto, Japan",
    duration: "6 days / 5 nights",
    price: "$980",
    image: images.kyoto,
    highlights: ["Ryokan stay", "Temple walks", "Tea ceremony"],
    itinerary: [
      "Arrive into a ryokan stay shaped around quiet hospitality.",
      "Walk temple routes before the crowds and pause for tea culture.",
      "Spend the final day through gardens, craft streets, and a lantern-lit meal.",
    ],
  },
];
