import { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "herbal-facewash-powder",
    name: "Herbal Facewash Powder",
    category: "Skin Care",
    image: "/assets/products/herbal-facewash-powder.png",
    description: "A powdered facial wash from HarithAyur Healthcare.",
    benefits: [],
    ingredients: [],
    howToUse: [],
    philosophy: "",
  },
  {
    slug: "glowing-moisturizing-face-mist",
    name: "Glowing Moisturizing Face Mist",
    category: "Skin Care",
    image: "/assets/products/glowing-moisturizing-face-mist.png",
    description: "A moisturizing face mist in a spray bottle from HarithAyur Healthcare.",
    benefits: [],
    ingredients: [],
    howToUse: [],
    philosophy: "",
  },
  {
    slug: "glowing-herbal-body-oil",
    name: "Glowing Herbal Body Oil",
    category: "Body Care",
    image: "/assets/products/glowing-herbal-body-oil.png",
    description: "A herbal body oil from HarithAyur Healthcare.",
    benefits: [],
    ingredients: [],
    howToUse: [],
    philosophy: "",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
