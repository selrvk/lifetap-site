import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductImage from "./ProductImage";
import type { Product } from "@/lib/products";

const AVAILABILITY_STYLE: Record<Product["availability"], string> = {
  Available: "border-mint-accent/30 bg-mint-accent/10 text-mint-accent",
  "Pre-order": "border-teal-bright/40 bg-teal-bright/15 text-mint-pale",
  "Coming Soon": "border-white/15 bg-white/[0.06] text-mint/60",
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl3 border border-white/10 bg-ink-soft/40 transition-all duration-300 hover:-translate-y-1 hover:border-mint-accent/25">
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-ink to-ink-soft">
        <span
          className={`absolute right-4 top-4 z-10 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] ${
            AVAILABILITY_STYLE[product.availability]
          }`}
        >
          {product.availability}
        </span>
        <ProductImage src={product.image} alt={product.name} fit="contain" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-mint">{product.name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.06em] text-mint-accent/80">{product.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mint/60">{product.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-mono text-base font-semibold text-mint">{product.price}</span>
          <Link
            href={`/order?product=${product.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-mint-accent px-4 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
