import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, i) => (
        <Reveal key={product.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
