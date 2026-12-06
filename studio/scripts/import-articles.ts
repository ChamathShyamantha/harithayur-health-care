/**
 * One-off import of the two hand-written articles from data/articles.ts.
 * Run from studio/:  npx sanity exec scripts/import-articles.ts --with-user-token
 *
 * Idempotent: documents use fixed ids, so running it twice updates rather
 * than duplicates. Images are uploaded once; Sanity dedupes identical files.
 */
import { createReadStream } from "node:fs";
import { resolve } from "node:path";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });
const assetsDir = resolve(process.cwd(), "../public/assets");

interface LocalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  paragraphs: string[];
}

// Copied from data/articles.ts at the time of the move.
const articles: LocalArticle[] = [
  {
    id: "article-understanding-your-dosha",
    slug: "understanding-your-dosha",
    title: "Understanding Your Dosha: A Guide to Vata, Pitta, and Kapha",
    excerpt:
      "Discover how your unique dosha can influence health, energy, digestion and overall balance.",
    category: "Ayurvedic Living",
    image: "blog-dosha.webp",
    imageAlt: "Ayurvedic spices and herbs arranged in small bowls",
    publishedAt: "2026-11-01T08:00:00.000Z",
    paragraphs: [
      "In Ayurveda, every individual is shaped by a unique combination of three vital energies, or doshas: Vata, Pitta, and Kapha. Understanding your dominant dosha is the first step toward personalized wellness.",
      "Vata governs movement and is associated with creativity and quick thinking, but can lead to anxiety and irregular digestion when imbalanced. Pitta governs transformation, fueling metabolism and sharp intellect, but can manifest as irritability or inflammation in excess. Kapha governs structure and stability, offering strength and calm, but can lead to sluggishness when out of balance.",
      "By recognizing your dosha, you can make intentional choices in diet, daily routine, and lifestyle that restore equilibrium, the foundation of authentic Ayurvedic wellness.",
    ],
  },
  {
    id: "article-ayurveda-monsoon",
    slug: "ayurveda-monsoon",
    title: "Ayurveda in the Monsoon: Caring for the Body Through the Rains",
    excerpt:
      "How Ayurveda has long approached the rainy season: warmer food, warm oil, and a steadier daily routine.",
    category: "Seasonal Care",
    image: "blog-hela-wedakama.webp",
    imageAlt: "Rain-wet tropical foliage beside a traditional clay vessel",
    publishedAt: "2026-11-15T08:00:00.000Z",
    paragraphs: [
      "Ayurveda has written about the seasons for as long as it has been written down. The classical texts describe the rains as the time when digestion slows and the body is most easily thrown out of balance.",
      "The traditional response is simple: warming spices, lighter food that is cooked rather than raw, root decoctions, and warm oil massage to ease the heaviness of humid weeks. Herbal steam is used in the same spirit.",
      "Which of these suit you depends on your own constitution and what the season is doing to it. If you would like to know, ask Dr. Rasanjana.",
    ],
  },
];

function toBlocks(paragraphs: string[]) {
  return paragraphs.map((text, index) => ({
    _type: "block",
    _key: `p${index}`,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `s${index}`, text, marks: [] }],
  }));
}

async function run() {
  for (const article of articles) {
    const asset = await client.assets.upload(
      "image",
      createReadStream(resolve(assetsDir, article.image)),
      { filename: article.image },
    );

    await client.createOrReplace({
      _id: article.id,
      _type: "article",
      language: "en",
      title: article.title,
      slug: { _type: "slug", current: article.slug },
      excerpt: article.excerpt,
      category: article.category,
      mainImage: {
        _type: "image",
        asset: { _type: "reference", _ref: asset._id },
        alt: article.imageAlt,
      },
      body: toBlocks(article.paragraphs),
      publishedAt: article.publishedAt,
    });

    console.log(`Imported: ${article.title}`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
