import { Article } from "@/types";

export const articles: Article[] = [
  {
    slug: "understanding-your-dosha",
    title: "Understanding Your Dosha: A Guide to Vata, Pitta, and Kapha",
    excerpt:
      "Discover how your unique dosha can influence health, energy, digestion and overall balance.",
    image: "/assets/blog-dosha.webp",
    category: "Ayurvedic Living",
    content: [
      "In Ayurveda, every individual is shaped by a unique combination of three vital energies, or doshas: Vata, Pitta, and Kapha. Understanding your dominant dosha is the first step toward personalized wellness.",
      "Vata governs movement and is associated with creativity and quick thinking, but can lead to anxiety and irregular digestion when imbalanced. Pitta governs transformation, fueling metabolism and sharp intellect, but can manifest as irritability or inflammation in excess. Kapha governs structure and stability, offering strength and calm, but can lead to sluggishness when out of balance.",
      "By recognizing your dosha, you can make intentional choices in diet, daily routine, and lifestyle that restore equilibrium, the foundation of authentic Ayurvedic wellness.",
    ],
  },
  {
    slug: "ayurveda-monsoon",
    title: "Ayurveda in the Monsoon: Caring for the Body Through the Rains",
    excerpt:
      "How Ayurveda has long approached the rainy season: warmer food, warm oil, and a steadier daily routine.",
    image: "/assets/blog-hela-wedakama.webp",
    category: "Herbal Wisdom",
    content: [
      "Ayurveda has written about the seasons for as long as it has been written down. The classical texts describe the rains as the time when digestion slows and the body is most easily thrown out of balance.",
      "The traditional response is simple: warming spices, lighter food that is cooked rather than raw, root decoctions, and warm oil massage to ease the heaviness of humid weeks. Herbal steam is used in the same spirit.",
      "Which of these suit you depends on your own constitution and what the season is doing to it. If you would like to know, ask Dr. Rasanjana.",
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
