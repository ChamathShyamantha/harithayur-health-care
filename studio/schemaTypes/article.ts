import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * An Insights article. One document per language: the Sinhala version of an
 * article is its own document, linked to the English one through `translation`,
 * so each can be written, reviewed and published on its own schedule.
 */
export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "settings", title: "Settings" },
  ],
  fields: [
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      group: "settings",
      options: {
        list: [
          { title: "English", value: "en" },
          { title: "සිංහල (Sinhala)", value: "si" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "en",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      description: "Sentence case, no full stop at the end.",
      validation: (rule) => rule.required().max(110),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "settings",
      description:
        "The end of the page address, for example ayurveda-monsoon. Click Generate to make it from the title. Use English letters for Sinhala articles too.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      type: "text",
      rows: 3,
      group: "content",
      description:
        "One or two sentences. Shown on the article list and as the opening line of the article.",
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "content",
      options: {
        list: [
          "Ayurvedic Living",
          "Herbal Wisdom",
          "Seasonal Care",
          "Skin & Body Care",
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      description:
        "A landscape photo works best. Click the crop icon to choose which part stays in view.",
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description:
            "Describe what the photo shows, for people who cannot see it. Example: Herbs drying on a wooden rack.",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Article text",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet list", value: "bullet" },
            { title: "Numbered list", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Address",
                    type: "url",
                    validation: (rule) =>
                      rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
                  }),
                ],
              }),
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Image description",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      group: "settings",
      description: "Articles are listed newest first.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "translation",
      title: "Same article in the other language",
      type: "reference",
      group: "settings",
      description:
        "Optional. Link the English and Sinhala versions so readers can switch between them.",
      to: [{ type: "article" }],
      weak: true,
      options: {
        filter: ({ document }) => ({
          filter: "language != $language && _id != $id",
          params: {
            language: (document as { language?: string }).language ?? "en",
            id: (document._id ?? "").replace(/^drafts\./, ""),
          },
        }),
      },
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      language: "language",
      category: "category",
      media: "mainImage",
    },
    prepare({ title, language, category, media }) {
      return {
        title,
        subtitle: `${language === "si" ? "සිංහල" : "English"} · ${category ?? "No category"}`,
        media,
      };
    },
  },
});
