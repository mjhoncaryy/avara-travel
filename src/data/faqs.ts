export type FAQ = {
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    question: "Can I customize the itinerary?",
    answer:
      "Yes. The interface is a frontend preview, but the product concept is built around flexible routes shaped by season, pace, and travel style.",
  },
  {
    question: "Is this a real booking website?",
    answer:
      "Not yet. This project is frontend-only, so booking actions show preview feedback instead of sending requests to a backend.",
  },
  {
    question: "Are login and register functional?",
    answer:
      "They are polished demo flows. Submitting either form displays a frontend preview message and no authentication is connected.",
  },
  {
    question: "What is included in each package?",
    answer:
      "Each package card highlights duration, core experiences, starting price, and a short itinerary preview in the detail modal.",
  },
  {
    question: "Can I request a private trip?",
    answer:
      "The current UI presents the request flow as a preview. In a production version, this would connect to a trip-design inquiry form.",
  },
];
