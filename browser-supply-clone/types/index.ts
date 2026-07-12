// ===== Navigation Types =====
export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "x" | "youtube";
}

export interface NavCTA {
  label: string;
  href: string;
}

export interface NavigationData {
  logo: {
    text: string;
    href: string;
  };
  links: NavLink[];
  social: SocialLink[];
  cta: NavCTA;
}

// ===== Hero Types =====
export interface HeroData {
  badge: string;
  headline: {
    line1: string;
    line2Normal: string;
    line2Italic: string;
  };
  description: string;
  stats?: {
    value: string;
    label: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

// ===== Template Types =====
export interface Template {
  id: string;
  name: string;
  badge: string | null;
  category: string;
  price: string;
  href: string;
  image: string;
  tags: string[];
}

export interface TemplatesData {
  heading: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  templates: Template[];
}

// ===== Feature Types =====
export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesData {
  headline: string;
  description: string;
  badge: string;
  features: Feature[];
}

// ===== Quiz Types =====
export interface QuizData {
  badge: string;
  headline: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

// ===== Process Types =====
export interface ProcessStep {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessData {
  badge: string;
  heading: string;
  description: string;
  steps: ProcessStep[];
}

// ===== Founder Types =====
export interface Stat {
  value: string;
  label: string;
}

export interface FounderData {
  badge: string;
  headline: string;
  subheadline: string;
  story: string[];
  stats: Stat[];
  cta?: {
    label: string;
    href: string;
  };
  image: string;
}

// ===== Testimonial Types =====
export interface Testimonial {
  id: number;
  quote: string;
  rating: number;
  name: string;
  avatar: string;
}

export interface TestimonialsData {
  heading: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  testimonials: Testimonial[];
}

// ===== Pricing Types =====
export interface PricingFeature {
  icon: string;
  text: string;
}

export interface PricingPlan {
  id: string;
  type: string;
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  featured: boolean;
  cta: {
    label: string;
    href: string;
  };
  features: PricingFeature[];
}

export interface PricingData {
  badge: string;
  heading: string;
  description: string;
  plans: PricingPlan[];
}

// ===== Footer Types =====
export interface FooterData {
  logo: {
    text: string;
    href: string;
  };
  tagline: string;
  social: SocialLink[];
  columns: {
    links: NavLink[];
  }[];
  copyright: {
    text: string;
    framerText: string;
    framerHref: string;
    suffix: string;
  };
}
