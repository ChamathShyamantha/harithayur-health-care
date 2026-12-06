import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { DayRhythm } from "@/components/insights/DayRhythm";
import { ConsultBand } from "@/components/home/ConsultBand";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: { absolute: "Harithayur Ayurvedic Insights" },
  description:
    "Notes from the Harithayur dispensary on doshas, seasonal care and what Ayurveda actually says.",
  alternates: {
    canonical: "/insights",
    languages: { en: "/insights", si: "/si/insights" },
  },
};

/**
 * The writing, then the one piece of Ayurvedic knowledge that is more useful drawn
 * than written. A short archive would otherwise leave this page as a list of links,
 * and the day's rhythm is the thing a visitor can act on before they buy anything.
 */
export default async function InsightsPage() {
  const articles = await getArticles("en");

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        heading="Ayurvedic Insights"
        subheading="Notes from the dispensary."
        description="Written where the remedies are prepared, on what the tradition actually says rather than what it is usually sold as."
      >
        <Link
          href="/si/insights"
          hrefLang="si"
          lang="si"
          className="focus-ring inline-flex min-h-11 items-center rounded-pill text-[0.8125rem] text-forest underline decoration-1 underline-offset-4 hover:text-botanical"
        >
          සිංහල ලිපි
        </Link>
      </PageHeader>

      <section className="border-b border-sage-line pb-20 md:pb-28">
        <Container>
          <InsightsGrid articles={articles} />
        </Container>
      </section>

      <DayRhythm />
      <ConsultBand />
    </>
  );
}
