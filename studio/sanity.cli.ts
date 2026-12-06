import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  // `npm run deploy` publishes the Studio at https://harithayur.sanity.studio
  studioHost: "harithayur",
  deployment: {
    appId: "nfkogbna8rs93k36lf7sw1vb",
  },
});
