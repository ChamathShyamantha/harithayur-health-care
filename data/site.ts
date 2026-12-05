import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Harithayur",
  tagline: "Ayurvedic Consultation and Remedies from Sri Lanka",
  description:
    "Ayurvedic consultation with Dr. Rasanjana Ilangkoon, and remedies and skin care ground by hand in Sri Lanka.",
  url: process.env.NEXT_PUBLIC_API_URL ?? "https://harithayur.com",
  logo: "/assets/harithayur-logo.png",
  contact: {
    whatsappNumber: "+94703482814",
    whatsappDisplay: "+94 70 348 2814",
    email: "info@harithayur.com",
    businessHours: "8:00 AM - 6:00 PM",
    businessDays: "Mon - Sat",
  },
  whatsappDefaultMessage:
    "Hello Dr. Rasanjana, I would like advice about: ",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};
