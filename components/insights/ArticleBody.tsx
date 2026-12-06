import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { RichTextNode } from "@/types";
import { sanityImageUrl } from "@/lib/sanity/image";

interface BodyImage {
  _type: "image";
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
}

// Each element matches the article page's existing reading styles, so a piece
// written in Sanity sets exactly like the hand-written ones did.
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-[1.0625rem] leading-[1.75] text-text-dark">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="display mt-6 text-[clamp(1.5rem,2.6vw,2rem)] text-forest-deep">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="display mt-2 text-xl text-forest-deep md:text-2xl">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="display border-l border-sage-line pl-6 text-[1.25rem] leading-snug text-forest">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="flex list-disc flex-col gap-2 pl-6 text-[1.0625rem] leading-[1.75] text-text-dark marker:text-botanical">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="flex list-decimal flex-col gap-2 pl-6 text-[1.0625rem] leading-[1.75] text-text-dark marker:text-botanical">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = (value as { href?: string } | undefined)?.href ?? "#";
      const external = /^https?:/.test(href);
      return (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-forest underline decoration-1 underline-offset-4 hover:text-botanical"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const image = value as BodyImage;
      if (!image.asset) return null;
      return (
        <figure className="my-4 flex flex-col gap-3">
          <div className="relative aspect-3/2 w-full overflow-hidden rounded-soft bg-sage-deep">
            <Image
              src={sanityImageUrl(image, 1400)}
              alt={image.alt ?? ""}
              fill
              sizes="(min-width: 768px) 68ch, 92vw"
              className="object-cover"
            />
          </div>
          {image.caption ? (
            <figcaption className="text-[0.8125rem] text-text-muted">{image.caption}</figcaption>
          ) : null}
        </figure>
      );
    },
  },
};

export function ArticleBody({ value }: { value: RichTextNode[] }) {
  return (
    <div className="flex flex-col gap-6">
      <PortableText value={value} components={components} />
    </div>
  );
}
