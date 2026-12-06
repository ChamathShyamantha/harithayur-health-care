import type { Language } from "@/lib/articles";

/**
 * Interface words on the Insights pages, in both languages. Article text itself
 * comes from Sanity; only the labels around it live here.
 *
 * The Sinhala strings should be read by a native speaker (ideally Dr.
 * Rasanjana) before the first Sinhala article goes live.
 */
export const insightsLabels = {
  en: {
    basePath: "/insights",
    allInsights: "All insights",
    readArticle: "Read Article",
    questionsHeading: "Questions about what you just read?",
    questionsBody:
      "Dr. Rasanjana will read your situation properly and tell you what actually applies to you.",
    disclaimer:
      "This is general information, not a diagnosis. Dr. Rasanjana will look at your situation before recommending anything. In an emergency, go to your nearest hospital.",
    consult: "Consult on WhatsApp",
    consultMessage: "Hello Dr. Rasanjana, I have a question about an article I read: ",
    otherLanguage: "සිංහලෙන් කියවන්න",
  },
  si: {
    basePath: "/si/insights",
    allInsights: "සියලු ලිපි",
    readArticle: "ලිපිය කියවන්න",
    questionsHeading: "ඔබ කියවූ දේ ගැන ප්‍රශ්න තිබේද?",
    questionsBody:
      "වෛද්‍ය රසාංජනා ඔබේ තත්ත්වය හොඳින් සලකා බලා, ඔබට සැබවින්ම අදාළ දේ පවසනු ඇත.",
    disclaimer:
      "මෙය සාමාන්‍ය තොරතුරු පමණි, රෝග විනිශ්චයක් නොවේ. කිසිවක් නිර්දේශ කිරීමට පෙර වෛද්‍ය රසාංජනා ඔබේ තත්ත්වය සලකා බලනු ඇත. හදිසි අවස්ථාවකදී, ළඟම ඇති රෝහලට යන්න.",
    consult: "WhatsApp හරහා විමසන්න",
    consultMessage: "ආයුබෝවන් වෛද්‍ය රසාංජනා, මා කියවූ ලිපියක් ගැන ප්‍රශ්නයක් ඇත: ",
    otherLanguage: "Read in English",
  },
} satisfies Record<Language, Record<string, string>>;

const sinhalaCategories: Record<string, string> = {
  "Ayurvedic Living": "ආයුර්වේද ජීවන රටාව",
  "Herbal Wisdom": "ඖෂධීය දැනුම",
  "Seasonal Care": "සෘතුමය සත්කාර",
  "Skin & Body Care": "සම සහ ශරීර සත්කාර",
};

export function categoryLabel(category: string, language: Language): string {
  return language === "si" ? (sinhalaCategories[category] ?? category) : category;
}

export function articlePath(slug: string, language: Language): string {
  return `${insightsLabels[language].basePath}/${slug}`;
}
