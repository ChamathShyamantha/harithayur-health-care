import { createClient } from "@sanity/client";

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

/**
 * Null until a project id is configured, so the site keeps building from the
 * local articles in data/articles.ts before Sanity is connected.
 *
 * useCdn is off on purpose: Next caches every query (see lib/articles.ts), so
 * Sanity is only asked when a page is built or refreshed, and the live API
 * returns a just-published article immediately where the CDN can lag.
 */
export const sanityClient = sanityProjectId
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: "2025-02-19",
      useCdn: false,
      perspective: "published",
    })
  : null;
