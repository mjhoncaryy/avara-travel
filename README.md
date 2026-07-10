# 🌴 Avara Travel — Curated Escapes

A premium, cinematic **frontend-only** landing page for a fictional travel agency. Built with Next.js, Tailwind CSS, and Framer Motion.

> **⚠️ Frontend Preview Only** — This project is a static frontend website. There is no backend, database, or authentication service. All interactive actions (login, register, booking, newsletter) trigger local preview toasts instead of real API calls.

---

## ✨ Features

- **Cinematic Hero Section** — Full-viewport hero with parallax scrolling and animated "Komodo Islands" escape card
- **Destination & Experience Showcases** — Card-based layouts with hover animations and scroll-triggered reveals
- **Travel Packages** — Interactive package cards with detailed modal views (itinerary, highlights, pricing)
- **Gallery Section** — Masonry-style image grid with smooth entrance animations
- **Why Choose Us** — Accordion-style value propositions with expand/collapse interactions
- **Testimonials** — Customer review carousel with glassmorphism design
- **FAQ Accordion** — Animated expand/collapse with smooth height transitions
- **Auth Modals** — Fully designed Login & Register modals (UI only, no real auth)
- **Smooth Scrolling** — Lenis-powered smooth scroll experience across the page
- **Fully Responsive** — Optimized for mobile, tablet, and desktop viewports
- **Mobile Navigation** — Animated full-screen mobile menu with staggered item reveals
- **Accessibility** — Semantic HTML, ARIA attributes, focus-visible outlines, and reduced-motion support

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://motion.dev/) | Animations & scroll-triggered effects |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind directives & base styles
│   ├── layout.tsx           # Root layout (fonts, metadata)
│   └── page.tsx             # Entry point → renders HomePage
├── components/
│   ├── HomePage.tsx          # Main page assembler & state manager
│   ├── layout/
│   │   ├── Navbar.tsx        # Responsive navigation bar
│   │   ├── MobileMenu.tsx    # Full-screen mobile nav overlay
│   │   └── Footer.tsx        # Footer with newsletter form
│   ├── sections/
│   │   ├── HeroSection.tsx           # Hero with parallax
│   │   ├── IntroSection.tsx          # Value proposition intro
│   │   ├── DestinationsSection.tsx   # Popular destinations
│   │   ├── ExperiencesSection.tsx    # Travel experience types
│   │   ├── PackagesSection.tsx       # Travel packages grid
│   │   ├── GallerySection.tsx        # Photo gallery
│   │   ├── WhyChooseSection.tsx      # Why choose us accordion
│   │   ├── TestimonialsSection.tsx   # Customer reviews
│   │   ├── FAQSection.tsx            # FAQ section
│   │   └── FinalCTASection.tsx       # Bottom call-to-action
│   ├── ui/
│   │   ├── Button.tsx         # Reusable button component
│   │   ├── AuthModal.tsx      # Login/Register modal
│   │   ├── PackageModal.tsx   # Package detail modal
│   │   ├── PackageCard.tsx    # Package card component
│   │   ├── DestinationCard.tsx
│   │   ├── ExperienceCard.tsx
│   │   ├── FAQAccordion.tsx
│   │   ├── Reveal.tsx         # Scroll-reveal animation wrapper
│   │   ├── ScrollStack.tsx    # Parallax scroll wrapper
│   │   ├── SectionLabel.tsx   # Section number label
│   │   └── Toast.tsx          # Toast notification
│   └── providers/
│       └── SmoothScrollProvider.tsx  # Lenis smooth scroll setup
├── data/
│   ├── destinations.ts    # Destination data
│   ├── experiences.ts     # Experience data
│   ├── packages.ts        # Package data
│   ├── testimonials.ts    # Testimonial data
│   ├── faqs.ts            # FAQ data
│   └── images.ts          # Centralized image URLs (Unsplash)
└── lib/
    ├── utils.ts           # Utility functions (cn)
    └── motion.ts          # Framer Motion animation variants
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/avara-travel.git
cd avara-travel

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📸 Image Credits

All images are sourced from [Unsplash](https://unsplash.com/) and loaded via external URLs. No images are stored in the repository.

---

## 📄 License

This project is for educational and portfolio purposes. Feel free to use it as a reference or starting point for your own projects.
