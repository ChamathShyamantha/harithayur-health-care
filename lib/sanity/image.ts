import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityDataset, sanityProjectId } from "@/lib/sanity/client";

const builder = createImageUrlBuilder({
  projectId: sanityProjectId,
  dataset: sanityDataset,
});

type ImageSource = Parameters<typeof builder.image>[0];

/**
 * A Sanity CDN URL that respects the editor's crop and hotspot, sized and
 * format-negotiated (WebP/AVIF) by Sanity rather than by the host.
 */
export function sanityImageUrl(source: ImageSource, width: number): string {
  return builder.image(source).width(width).fit("max").auto("format").url();
}
