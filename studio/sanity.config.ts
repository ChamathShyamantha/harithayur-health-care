import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

export default defineConfig({
  name: "harithayur",
  title: "Harithayur",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("English articles")
              .child(
                S.documentList()
                  .title("English articles")
                  .filter('_type == "article" && language == "en"')
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
            S.listItem()
              .title("සිංහල ලිපි (Sinhala articles)")
              .child(
                S.documentList()
                  .title("Sinhala articles")
                  .filter('_type == "article" && language == "si"')
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
          ]),
    }),
    // Query playground, for the developer; editors can ignore it.
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
