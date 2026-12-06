import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";
import { ArticleDetail } from "@/components/insights/ArticleDetail";

// Published articles are prerendered at build time. One published after the
// build is rendered on its first visit and cached from then on.
export async function generateStaticParams() {
  const slugs = await getArticleSlugs("en");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "en");

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/insights/${slug}`,
      languages: article.translationSlug
        ? { en: `/insights/${slug}`, si: `/si/insights/${article.translationSlug}` }
        : { en: `/insights/${slug}` },
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "en");

  if (!article) {
    notFound();
  }

  return <ArticleDetail article={article} />;
}
