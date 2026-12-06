import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Abhaya_Libre, Geist, Newsreader, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { VineField } from "@/components/ui/VineField";
import { siteConfig } from "@/data/site";

// Newsreader carries the heritage register: Ayurveda's authority is textual, and an
// editorial old-style serif reads as manuscript rather than supplement startup.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

// Sinhala. Only the sinhala subset is loaded, and each face sits after its Latin
// partner in the font stacks (globals.css), so Latin text never changes and the
// browser downloads these files only on pages that contain Sinhala characters.
// Abhaya Libre is the display voice: a calligraphic, manuscript-like Sinhala that
// matches Newsreader's register. Its small x-height makes it too small for running
// text, so paragraphs use Noto Sans Sinhala, the most legible Sinhala on a phone.
const abhayaLibre = Abhaya_Libre({
  variable: "--font-abhaya",
  subsets: ["sinhala"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

const notoSansSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    /* Landscape, because social cards crop hard to about 1.91:1 and the old
       portrait hero lost most of its subject. This one is also free of the
       lettering that got baked into the pixels of the original hero shot. */
    images: ["/assets/remedy-shelf.webp"],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${geist.variable} ${abhayaLibre.variable} ${notoSansSinhala.variable} h-full`}
    >
      <body className="relative min-h-full flex flex-col overflow-x-hidden text-text-dark">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <VineField />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
