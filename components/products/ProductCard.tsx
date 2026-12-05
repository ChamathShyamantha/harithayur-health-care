import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  return (
    <article className="group flex h-full flex-col min-w-0">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="shape-arch relative aspect-4/5 overflow-hidden bg-sage-deep"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex flex-1 flex-col items-start gap-3 pt-5">
        <span className="eyebrow rounded-pill bg-wood/10 px-3 py-1.5 text-wood">
          {product.category}
        </span>
        <h3 className="display text-3xl text-forest-deep">
          <Link
            href={href}
            className="focus-ring -my-1.5 inline-block rounded-pill py-1.5 transition-colors duration-200 hover:text-botanical"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-base leading-relaxed text-forest">
          {product.summary}
        </p>

        {product.benefits.length > 0 ? (
          <ul className="flex flex-wrap gap-2 pt-1">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-pill bg-sage-deep px-3.5 py-2 text-[0.8125rem] text-forest"
              >
                {benefit}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5">
          <WhatsAppButton
            label="Consult & Get a Quote"
            message={`Hello Dr. Rasanjana, I would like to ask about the ${product.name}.`}
          />
        </div>
      </div>
    </article>
  );
}
