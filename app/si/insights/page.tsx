import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { InsightsGrid } from "@/components/insights/InsightsGrid";
import { ConsultBand } from "@/components/home/ConsultBand";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: { absolute: "Harithayur ආයුර්වේද ලිපි" },
  description: "Harithayur ඖෂධාගාරයෙන් ආයුර්වේදය ගැන සිංහල ලිපි.",
  alternates: {
    canonical: "/si/insights",
    languages: { en: "/insights", si: "/si/insights" },
  },
};

/**
 * Sinhala writing from Sanity. The page exists before the first Sinhala article
 * does, so it says plainly that the writing is coming and points to the English
 * pieces rather than showing an empty grid.
 */
export default async function SinhalaInsightsPage() {
  const articles = await getArticles("si");

  return (
    <div lang="si">
      <PageHeader
        heading="ආයුර්වේද ලිපි"
        subheading="ඖෂධාගාරයෙන් සටහන්."
        description="ඖෂධ සකස් කරන තැනින් ලියූ, ආයුර්වේද සම්ප්‍රදාය සැබවින්ම පවසන දේ."
      >
        <Link
          href="/insights"
          hrefLang="en"
          lang="en"
          className="focus-ring inline-flex min-h-11 items-center rounded-pill text-[0.8125rem] text-forest underline decoration-1 underline-offset-4 hover:text-botanical"
        >
          Read in English
        </Link>
      </PageHeader>

      <section className="border-b border-sage-line pb-20 md:pb-28">
        <Container>
          {articles.length > 0 ? (
            <InsightsGrid articles={articles} />
          ) : (
            <div className="flex flex-col items-start gap-5 rounded-plush border border-border-subtle bg-sage-deep px-6 py-14 sm:px-8 sm:py-16">
              <h2 className="display text-3xl text-forest-deep">
                සිංහල ලිපි ඉක්මනින් පළ වේ
              </h2>
              <p className="max-w-[46ch] text-sm text-text-muted">
                පළමු සිංහල ලිපි දැනට සකස් වෙමින් පවතී. මේ අතර, ඉංග්‍රීසි ලිපි කියවන්න.
              </p>
              <span lang="en">
                <Button href="/insights" variant="primary">
                  Read the English articles
                </Button>
              </span>
            </div>
          )}
        </Container>
      </section>

      <ConsultBand />
    </div>
  );
}
