import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import ProductGrid from "./ProductGrid";
import { products } from "@/lib/products";

export default function ShopSection() {
  return (
    <section id="shop" className="relative overflow-hidden border-t border-white/10 bg-ink-deep py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(40% 60% at 90% 10%, rgba(31,138,124,.2), transparent 60%), radial-gradient(40% 60% at 0% 100%, rgba(124,224,201,.08), transparent 60%)",
        }}
      />
      <div className="relative mx-auto w-[92%] max-w-[1200px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div className="max-w-[620px]">
            <Reveal>
              <Eyebrow>LifeTap Tags</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-tight text-mint">
                Carry your medical ID, however you live.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
                Three NFC form factors built for Philippine weather, sport, and everyday wear.
              </p>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-mint transition-colors hover:bg-white/5"
            >
              View all products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <ProductGrid products={products} />
      </div>
    </section>
  );
}
