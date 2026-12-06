import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import { ArticleDetail } from "@/components/insights/ArticleDetail";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs("si");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "si");
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/si/insights/${slug}`,
      languages: article.translationSlug
        ? { si: `/si/insights/${slug}`, en: `/insights/${article.translationSlug}` }
        : { si: `/si/insights/${slug}` },
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      locale: "si_LK",
    },
  };
}

export default async function SinhalaArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "si");
  if (!article) notFound();

  return <ArticleDetail article={article} />;
}
