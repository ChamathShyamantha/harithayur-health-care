import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Article } from "@/types";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/motion/Reveal";
import { RainyHero } from "@/components/insights/RainyHero";
import { ArticleBody } from "@/components/insights/ArticleBody";
import { articlePath, categoryLabel, insightsLabels } from "@/lib/i18n";

export function ArticleDetail({ article }: { article: Article }) {
  const language = article.language ?? "en";
  const t = insightsLabels[language];
  const otherLanguage = language === "en" ? "si" : "en";

  return (
    <article lang={language} className="pb-20 md:pb-28">
      <Container>
        <Link
          href={t.basePath}
          className="focus-ring mb-10 inline-flex items-center gap-2 rounded-soft py-2 text-[0.8125rem] text-text-muted transition-colors duration-200 hover:text-botanical"
        >
          <ArrowLeft size={15} aria-hidden />
          {t.allInsights}
        </Link>

        <Reveal className="flex flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="eyebrow">{categoryLabel(article.category, language)}</span>
            {/* Only when the other version exists: a switch to a missing page
                would be a dead end. */}
            {article.translationSlug ? (
              <Link
                href={articlePath(article.translationSlug, otherLanguage)}
                hrefLang={otherLanguage}
                lang={otherLanguage}
                className="focus-ring inline-flex min-h-11 items-center rounded-pill text-[0.8125rem] text-forest underline decoration-1 underline-offset-4 hover:text-botanical"
              >
                {t.otherLanguage}
              </Link>
            ) : null}
          </div>
          {/* The measure lives on the h1, not the wrapper. `ch` resolves against the
              element's own font-size, so 20ch on a 16px wrapper was capping the
              title at roughly 190px wide. */}
          <h1 className="display max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] text-forest-deep">
            {article.title}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12">
            {/* The monsoon piece gets rain on its hero, because that is what the
                article is about. Every other article gets the plain image. */}
            {article.slug === "ayurveda-monsoon" ? (
              <RainyHero src={article.image} />
            ) : (
              <div className="relative aspect-16/9 w-full overflow-hidden shape-arch bg-sage-deep">
                <Image
                  src={article.image}
                  alt={article.imageAlt ?? article.title}
                  fill
                  priority
                  sizes="100vw"
                  className="img-settle object-cover"
                />
              </div>
            )}
          </div>
        </Reveal>

        {/* Measure capped for reading; the intro sits larger to open the piece. */}
        <div className="mt-14 max-w-[68ch]">
          <p className="display mb-10 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-forest-deep">
            {article.excerpt}
          </p>

          {article.body?.length ? (
            <ArticleBody value={article.body} />
          ) : (
            <div className="flex flex-col gap-6">
              {article.content?.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[1.0625rem] leading-[1.75] text-text-dark"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          <div className="mt-16 flex flex-col items-start gap-4 border-t border-sage-line pt-10">
            <h2 className="display text-2xl text-forest-deep">{t.questionsHeading}</h2>
            <p className="max-w-[48ch] text-sm leading-relaxed text-text-muted">
              {t.questionsBody}
            </p>
            <p className="max-w-[48ch] text-[0.8125rem] leading-relaxed text-text-muted">
              {t.disclaimer}
            </p>
            <WhatsAppButton label={t.consult} message={`${t.consultMessage}${article.title}`} />
          </div>
        </div>
      </Container>
    </article>
  );
}
