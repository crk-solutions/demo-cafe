// Types for site.config.ts. You normally never need to edit this file.

export type BusinessType = "restaurant" | "cafe" | "salon";

export type MenuItem = {
  name: string;
  /** Price in PKR, as a plain number (e.g. 850). Use priceNote for "from" prices. */
  price: number;
  description?: string;
  /** Shown before the price, e.g. "from" or "per person". */
  priceNote?: string;
  /** Small badge, e.g. "Popular", "New", "Spicy". */
  tag?: string;
  /** Optional photo. Items with a photo and featured: true appear in "Bestsellers". */
  image?: string;
  featured?: boolean;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export type OpeningHours = {
  day: string;
  /** e.g. "9:00 AM – 11:00 PM" or "Closed" */
  hours: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  /** Short Instagram-style caption shown on hover. */
  caption?: string;
};

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** e.g. "Google review" */
  source?: string;
};

export type SiteConfig = {
  /** restaurant, cafe or salon: changes labels ("Menu" vs "Services") and SEO data. */
  type: BusinessType;
  name: string;
  tagline: string;
  /** Live URL once deployed, no trailing slash. Used for SEO, sitemap and share images. */
  url: string;
  /** Short city/area used in SEO text, e.g. "Bahadurabad, Karachi". */
  locality: string;

  colors: {
    /** Main brand colour (buttons, headings accents). */
    primary: string;
    /** Text colour on top of the primary colour. */
    primaryText: string;
    /** Secondary accent (badges, stars, highlights). */
    accent: string;
    /** Page background. */
    background: string;
    /** Section background for alternating sections. */
    surface: string;
    /** Main text colour. */
    text: string;
  };

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };

  hero: {
    heading: string;
    subheading: string;
    image: string;
    primaryButton: string;
    secondaryButton: string;
    /** Small label above the heading, e.g. "DHA Phase 6 · Karachi". */
    kicker?: string;
    /** Small photo shown overlapping the main hero image. */
    insetImage?: string;
    /** Little card on the hero image, e.g. today's special. */
    insetCard?: { label: string; title: string; price?: number };
    stats?: { value: string; label: string }[];
  };

  about: {
    heading: string;
    paragraphs: string[];
    image: string;
    highlights: string[];
  };

  /** Called "Menu" for restaurants/cafés and "Services" for salons. */
  menu: {
    heading: string;
    intro?: string;
    categories: MenuCategory[];
    footnote?: string;
  };

  /** Optional "Bestsellers" strip, built from menu items with featured: true. */
  featured?: { heading: string; intro?: string };

  /** Optional study / work-friendly section. */
  workspace?: {
    heading: string;
    intro: string;
    image: string;
    secondImage?: string;
    perks: { title: string; text: string }[];
    pass?: { name: string; price: number; includes: string };
    cta: string;
    ctaMessage: string;
    note?: string;
  };

  gallery: GalleryImage[];
  /** Instagram handle without @, shown above the gallery. */
  instagramHandle?: string;
  reviews: Review[];
  /** Small note under the reviews, e.g. that they are sample reviews. */
  reviewsNote?: string;
  hours: OpeningHours[];

  contact: {
    phone: string;
    /** International format, digits only, e.g. "923001234567". */
    whatsapp: string;
    /** Pre-filled WhatsApp message. */
    whatsappMessage: string;
    email?: string;
    address: string;
    /** What Google Maps should search for in the map embed. */
    mapQuery: string;
  };

  social: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    googleReviews?: string;
  };

  /** Turn sections on or off. Landing page = hero, menu, hours, contact. */
  sections: {
    about: boolean;
    menu: boolean;
    gallery: boolean;
    reviews: boolean;
    hours: boolean;
    contact: boolean;
  };

  /** Banner in the footer for demo sites. Leave out for real clients. */
  demoNotice?: string;

  /** Show "Website by CRK Solutions — 0339 2766707" (links to CRK WhatsApp) in the footer. */
  credit: boolean;
};
