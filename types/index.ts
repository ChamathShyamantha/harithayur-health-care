export interface ProductBenefit {
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  image: string;
  description: string;
  /** One line for cards. The full description belongs to the product page. */
  summary: string;
  benefits: string[];
  ingredients: string[];
  howToUse: string[];
  philosophy: string;
}

/** A Portable Text block or embedded object, as Sanity stores rich text. */
export interface RichTextNode {
  _type: string;
  _key?: string;
  [key: string]: unknown;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  /** Describes the image; falls back to the title when absent. */
  imageAlt?: string;
  category: string;
  language?: "en" | "si";
  publishedAt?: string;
  /** Plain paragraphs, used by the local articles in data/articles.ts. */
  content?: string[];
  /** Rich text from Sanity. Takes precedence over `content`. */
  body?: RichTextNode[];
  /** Slug of the same article in the other language, when linked. */
  translationSlug?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ContactInformation {
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  businessHours: string;
  businessDays: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  contact: ContactInformation;
  whatsappDefaultMessage: string;
  social: {
    label: string;
    href: string;
  }[];
}
