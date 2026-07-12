# Browser.supply Clone

A production-ready clone of [browser.supply](https://browser.supply/) — a premium Framer website templates marketplace.

Built as a Front-End Developer recruitment test with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

---

## 🚀 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 (App Router) | Framework |
| [TypeScript](https://typescriptlang.org) | ^5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | ^4 | Styling |
| [Framer Motion](https://framer.com/motion) | ^12 | Animations |
| [Lucide React](https://lucide.dev) | ^1 | Icons |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | latest | Class utilities |

---

## 📁 Project Structure

```
browser-supply-clone/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata, viewport
│   ├── page.tsx            # Homepage — assembles all sections
│   └── globals.css         # Global styles, Tailwind @theme, animations
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky navbar with scroll blur + mobile menu
│   │   └── Footer.tsx      # Footer with links, social, copyright
│   ├── sections/
│   │   ├── HeroSection.tsx         # Full-viewport hero with animated blobs
│   │   ├── TemplatesSection.tsx    # 4-col template grid with stagger animation
│   │   ├── FeaturesSection.tsx     # Split layout features list
│   │   ├── QuizSection.tsx         # CTA section with template collage
│   │   ├── FounderSection.tsx      # Split founder story + stats
│   │   ├── TestimonialsSection.tsx # Dual infinite marquee rows
│   │   └── PricingSection.tsx      # Single vs Bundle pricing cards
│   └── ui/
│       ├── Button.tsx          # Reusable button with variants
│       ├── Badge.tsx           # Badge / label component
│       ├── TemplateCard.tsx    # Template preview card with hover effects
│       ├── TestimonialCard.tsx # Testimonial card with star rating
│       ├── StarRating.tsx      # Star rating display
│       └── SectionWrapper.tsx  # Scroll-triggered fade-up wrapper
├── data/
│   ├── navigation.json     # Nav links, social, CTA
│   ├── hero.json           # Hero badge, headline, description, CTA
│   ├── templates.json      # Template cards data
│   ├── features.json       # Features list
│   ├── quiz.json           # Quiz section content
│   ├── founder.json        # Founder story and stats
│   ├── testimonials.json   # Customer testimonials
│   ├── pricing.json        # Pricing plans
│   └── footer.json         # Footer links and copyright
├── hooks/
│   └── useScrollAnimation.ts  # IntersectionObserver scroll animation hook
├── lib/
│   └── utils.ts            # cn() class name utility
├── types/
│   └── index.ts            # TypeScript interfaces for all data
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## 🎨 Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `background` | `#000000` | Page background |
| `surface` | `#141414` | Card backgrounds |
| `surface-2` | `#1c1c1c` | Elevated surfaces |
| `border` | `#2b2b2b` | Dividers, card borders |
| `text-primary` | `#ffffff` | Headings, primary text |
| `text-muted` | `#ababab` | Secondary text, labels |
| `text-dim` | `#5e5e5e` | Tertiary, captions |
| `accent-orange` | `#d1762c` | Warm glow blob color |
| `accent-purple` | `#9061ff` | Accent highlights |
| `accent-green` | `#33d478` | Check icons |

### Typography

- **Display/Headings (Serif)**: Gambetta — loaded from [fontshare CDN](https://www.fontshare.com/)
- **Body/UI (Sans)**: Inter — loaded from Google Fonts via `next/font`

### Animations

| Animation | Implementation | Details |
|---|---|---|
| Hero blob pulse | CSS `@keyframes blobPulse` | 8s ease-in-out infinite, scale + translate |
| Section fade-up | Framer Motion `initial/animate` | 0.6s, cubic-bezier easing on scroll |
| Card stagger | Framer Motion `variants` | 70ms child stagger delay |
| Testimonials marquee | CSS `@keyframes marquee` | 55s linear infinite, pause-on-hover |
| Navbar blur | React `useEffect` scroll listener | `backdrop-filter: blur(20px)` |

---

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd browser-supply-clone

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## 🚀 Deploy to Vercel

The fastest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import the repository on [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

No environment variables required for the base configuration.

---

## 🗂️ Data Architecture

All content is stored in JSON files under `/data/`. Each file maps to a TypeScript interface in `/types/index.ts`. This makes it trivial to replace static JSON with a REST API:

```typescript
// Before (static JSON)
import heroData from "@/data/hero.json";

// After (REST API — just change the import)
const heroData = await fetch("/api/hero").then(r => r.json());
```

The data shape is identical — zero component changes required.

---

## 📋 Features Implemented

- ✅ Sticky navbar with scroll-triggered backdrop blur
- ✅ Mobile hamburger menu
- ✅ Hero with Gambetta serif headline + animated warm gradient blobs
- ✅ Template grid (4-col) with staggered scroll animations
- ✅ Feature list with icon badges
- ✅ Quiz CTA with template collage imagery
- ✅ Founder section with split layout + animated stats
- ✅ Dual infinite marquee testimonials (pause-on-hover)
- ✅ Pricing cards (Single vs Bundle) with feature lists
- ✅ Footer with links, social icons, copyright
- ✅ Full TypeScript types
- ✅ SEO metadata (Open Graph, Twitter Cards)
- ✅ Accessible (ARIA labels, semantic HTML, role attributes)
- ✅ Responsive (mobile → tablet → desktop)
- ✅ Zero console errors on production build

---

## 🎯 Reference

Original site: [https://browser.supply/](https://browser.supply/)
