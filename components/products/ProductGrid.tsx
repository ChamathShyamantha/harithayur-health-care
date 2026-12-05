import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/motion/Reveal";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-plush border border-border-subtle bg-sage-deep px-6 py-14 sm:px-8 sm:py-16">
        <h3 className="display text-3xl text-forest-deep">No remedies to show yet</h3>
        <p className="max-w-[46ch] text-sm leading-relaxed text-text-muted">
          Our formulations are being prepared. Message our Ayurvedic experts and
          they will guide you to what suits you.
        </p>
        <WhatsAppButton label="Consult on WhatsApp" />
      </div>
    );
  }

  return (
    <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <Reveal key={product.slug} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
