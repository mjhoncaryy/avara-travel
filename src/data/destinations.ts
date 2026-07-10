import { images } from "./images";

export type Destination = {
  name: string;
  country: string;
  mood: string;
  image: string;
};

export const destinations: Destination[] = [
  {
    name: "Komodo Islands",
    country: "Indonesia",
    mood: "Wild coastlines",
    image: images.komodo,
  },
  {
    name: "Raja Ampat",
    country: "Indonesia",
    mood: "Blue silence",
    image: images.rajaAmpat,
  },
  {
    name: "Kyoto",
    country: "Japan",
    mood: "Slow mornings",
    image: images.kyoto,
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    mood: "Alpine clarity",
    image: images.alps,
  },
  {
    name: "Santorini",
    country: "Greece",
    mood: "Whitewashed sunsets",
    image: images.santorini,
  },
  {
    name: "Iceland",
    country: "Iceland",
    mood: "Otherworld roads",
    image: images.iceland,
  },
];
