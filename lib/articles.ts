import type { Article, RichTextNode } from "@/types";
import { articles as localArticles } from "@/data/articles";
import { sanityClient } from "@/lib/sanity/client";
import { sanityImageUrl } from "@/lib/sanity/image";

export type Language = "en" | "si";

/**
 * Every article query carries this tag. A publish in Sanity calls the webhook
 * at /api/revalidate, which expires the tag, so new writing appears without a
 * redeploy. The hourly revalidate is only a backstop if a webhook is missed.
 */
export const ARTICLES_TAG = "articles";
const cacheOptions = { next: { revalidate: 3600, tags: [ARTICLES_TAG] } };

interface SanityArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  language: Language;
  publishedAt?: string;
  image?: { asset?: { _ref: string } };
  imageAlt?: string;
  body?: RichTextNode[];
  translationSlug?: string;
}

const fields = `
  "slug": slug.current,
  title,
  excerpt,
  category,
  language,
  publishedAt,
  "image": mainImage,
  "imageAlt": mainImage.alt,
  body,
  "translationSlug": translation->slug.current
`;

function toArticle(doc: SanityArticle): Article {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    category: doc.category,
    language: doc.language,
    publishedAt: doc.publishedAt,
    image: doc.image?.asset ? sanityImageUrl(doc.image, 1600) : "/assets/texture-botanical.webp",
    imageAlt: doc.imageAlt,
    body: doc.body,
    translationSlug: doc.translationSlug,
  };
}

// Errors are deliberately not caught: if Sanity is unreachable during a
// refresh, Next keeps serving the last good page instead of caching an empty one.

export async function getArticles(language: Language = "en"): Promise<Article[]> {
  if (!sanityClient) return language === "en" ? localArticles : [];

  const docs = await sanityClient.fetch<SanityArticle[]>(
    `*[_type == "article" && language == $language && defined(slug.current)]
      | order(publishedAt desc) { ${fields} }`,
    { language },
    cacheOptions,
  );
  return docs.map(toArticle);
}

export async function getArticleBySlug(
  slug: string,
  language: Language = "en",
): Promise<Article | null> {
  if (!sanityClient) {
    return language === "en"
      ? (localArticles.find((article) => article.slug === slug) ?? null)
      : null;
  }

  const doc = await sanityClient.fetch<SanityArticle | null>(
    `*[_type == "article" && language == $language && slug.current == $slug][0] { ${fields} }`,
    { language, slug },
    cacheOptions,
  );
  return doc ? toArticle(doc) : null;
}

export async function getArticleSlugs(language: Language = "en"): Promise<string[]> {
  if (!sanityClient) return language === "en" ? localArticles.map((a) => a.slug) : [];

  return sanityClient.fetch<string[]>(
    `*[_type == "article" && language == $language && defined(slug.current)].slug.current`,
    { language },
    cacheOptions,
  );
}
