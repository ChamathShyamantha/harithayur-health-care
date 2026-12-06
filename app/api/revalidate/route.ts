import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { ARTICLES_TAG } from "@/lib/articles";

/**
 * Called by a Sanity webhook whenever an article is published, changed or
 * deleted. The request is signed with SANITY_REVALIDATE_SECRET (set the same
 * value as the webhook's secret in sanity.io/manage), so nobody else can force
 * the site to rebuild its pages.
 */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: "Revalidation is not configured" }, { status: 500 });
  }

  // The signature covers the raw body, so read it as text before parsing.
  const body = await request.text();
  const signature = request.headers.get(SIGNATURE_HEADER_NAME) ?? "";

  if (!(await isValidSignature(body, signature, secret))) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  // Stale-while-revalidate: visitors keep getting the current page while the
  // fresh one builds in the background.
  revalidateTag(ARTICLES_TAG, "max");
  return Response.json({ revalidated: true, now: Date.now() });
}
