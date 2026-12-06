import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { TrustBand } from "@/components/home/TrustBand";
import { BenefitsStrip } from "@/components/home/BenefitsStrip";
import { HeritageBand } from "@/components/home/HeritageBand";
import { BeautyBand } from "@/components/home/BeautyBand";
import { ConsultBand } from "@/components/home/ConsultBand";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RemedyMedallions } from "@/components/home/RemedyMedallions";
import { DoshaWheel } from "@/components/home/DoshaWheel";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { products } from "@/data/products";
import { getArticles } from "@/lib/articles";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
  description: siteConfig.description,
};

/**
 * Layout families in order, no repeats: asymmetric hero, hairline credential band,
 * bento, turning wheel, medallion row, herbarium sheets, full-bleed media, offset
 * editorial pair, accent closing band.
 *
 * The beauty band sits with the remedies rather than after the heritage story,
 * because hair and skin is a second product range and not a second narrative.
 */
export default async function HomePage() {
  // The two most recent pieces; the full archive lives on /insights.
  const articles = (await getArticles("en")).slice(0, 2);

  return (
    <>
      <Hero />
      <TrustBand />
      <BenefitsStrip />

      <DoshaWheel />

      <section className="border-b border-sage-line py-20 md:py-28">
        <Container className="flex flex-col gap-14 md:gap-20">
          <SectionHeading
            eyebrow="Our Remedies"
            heading="Made in small batches, matched to a person"
            description="Ground and blended by hand, a few at a time. Each one is matched to the person asking for it rather than picked off a shelf."
          />
          <RemedyMedallions products={products} />
        </Container>
      </section>

      <BeautyBand />

      <HeritageBand />

      <section className="border-b border-sage-line py-20 md:py-28">
        <Container className="flex flex-col gap-14 md:gap-20">
          <SectionHeading
            eyebrow="Insights"
            heading="Notes from the dispensary"
          />
          <InsightsGrid articles={articles} />
        </Container>
      </section>

      <ConsultBand />
    </>
  );
}
