import { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "herbal-facewash-powder",
    name: "Herbal Facewash Powder",
    category: "Skin Care",
    image: "/assets/products/herbal-facewash-powder.png",
    summary: "A fine herbal powder of licorice, rasakinda and barley for everyday washing that leaves skin comfortable.",
    description: "HarithAyur’s Herbal Facewash Powder blends finely milled herbs, including licorice (වැල්මී) and rasakinda (රසකිඳ), with barley powder. You can use it as your regular face wash. The fine powder gives it a smooth texture and is designed to cleanse while helping your skin retain moisture, so your face feels comfortable after washing. HarithAyur also offers a customized blend for individual skin needs. To ask about a blend for your skin, contact HarithAyur on WhatsApp at 070 348 2814.",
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
    summary: "A Keekirindiya face mist that helps keep skin's moisture in balance. Use it to freshen up, or as a toner.",
    description: "HarithAyur’s Glowing Moisturizing Face Mist is a facial spray made with Keekirindiya (කීකිරිඳිය) as its main herbal ingredient. It is formulated to help maintain the skin’s moisture balance, whether your skin tends to feel dry, oily, or shifts between the two. You can use it on its own as a mist when you want to freshen up during the day. It also doubles as a toner after washing your face with a cleanser or rinsing off a face pack. Dr. Rasanjana recommends a consultation before use if you have used skin-bleaching products or experience facial oiliness and darkening alongside nasal or sinus symptoms.",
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
    summary: "A herbal massage oil for normal to dry skin on the body. Massage it in, then rinse it off.",
    description: "HarithAyur’s Glowing Herbal Body Oil is a herbal massage oil for body care. It is designed for skin that tends toward normal or dry. Massage the oil into the skin, then rinse it off after your massage. If you already use a body pack, you can include it in the same care routine. Dr. Rasanjana recommends avoiding this oil on oily skin and reserving it for the body. HarithAyur offers a separate face oil for facial care.",
    benefits: [],
    ingredients: [],
    howToUse: [],
    philosophy: "",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
