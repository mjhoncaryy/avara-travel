# Avara Travel — Curated Escapes

A premium, cinematic landing page for a fictional travel agency. Built with Next.js, Tailwind CSS, and Framer Motion.

> **Frontend Preview Only** — This project is a static frontend website. There is no backend, database, or authentication service connected. All interactive actions (login, register, booking, newsletter) display local preview notifications and do not trigger real API calls.

---

## Features

- **Cinematic Hero** — Full-viewport hero with parallax scrolling and an animated destination card
- **Destination & Experience Showcases** — Card-based layouts with hover effects and scroll-triggered reveals
- **Travel Packages** — Interactive package cards with detailed modal views including itinerary, highlights, and pricing
- **Photo Gallery** — Masonry-style image grid with smooth entrance animations
- **Why Choose Us** — Accordion-style value propositions with expand/collapse interactions
- **Testimonials** — Customer review section with glassmorphism styling
- **FAQ** — Animated accordion with smooth height transitions
- **Authentication Modals** — Fully designed Login and Register flows (UI only)
- **Smooth Scrolling** — Lenis-powered scroll experience across the entire page
- **Responsive Design** — Optimized for mobile, tablet, and desktop viewports
- **Mobile Navigation** — Animated full-screen menu with staggered item reveals
- **Accessibility** — Semantic HTML, ARIA attributes, visible focus indicators, and reduced-motion support

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://motion.dev/) | Animations and scroll-triggered effects |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## Project Structure

```
src/
├── app/
│   ├── globals.css              # Tailwind directives and base styles
│   ├── layout.tsx               # Root layout, fonts, metadata
│   └── page.tsx                 # Entry point
│
├── components/
│   ├── HomePage.tsx             # Main page assembler and state manager
│   ├── layout/
│   │   ├── Navbar.tsx           # Responsive navigation bar
│   │   ├── MobileMenu.tsx       # Full-screen mobile navigation overlay
│   │   └── Footer.tsx           # Footer with newsletter form
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── IntroSection.tsx
│   │   ├── DestinationsSection.tsx
│   │   ├── ExperiencesSection.tsx
│   │   ├── PackagesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── WhyChooseSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   └── FinalCTASection.tsx
│   ├── ui/                      # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── AuthModal.tsx
│   │   ├── PackageModal.tsx
│   │   ├── PackageCard.tsx
│   │   ├── DestinationCard.tsx
│   │   ├── ExperienceCard.tsx
│   │   ├── FAQAccordion.tsx
│   │   ├── Reveal.tsx
│   │   ├── ScrollStack.tsx
│   │   ├── SectionLabel.tsx
│   │   └── Toast.tsx
│   └── providers/
│       └── SmoothScrollProvider.tsx
│
├── data/                        # Static content data
│   ├── destinations.ts
│   ├── experiences.ts
│   ├── packages.ts
│   ├── testimonials.ts
│   ├── faqs.ts
│   └── images.ts
│
└── lib/                         # Shared utilities
    ├── utils.ts
    └── motion.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm or yarn

### Installation

```bash
git clone https://github.com/mjhoncaryy/avara-travel.git
cd avara-travel
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Image Credits

All images are sourced from [Unsplash](https://unsplash.com/) and loaded via external URLs. No image assets are stored in this repository.

---

## License

This project is intended for educational and portfolio purposes.
