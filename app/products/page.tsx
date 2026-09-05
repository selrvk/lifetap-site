import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "LifeTap NFC keychains, wristbands, and wallet cards — order yours today.",
};

export default function ProductsPage() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 40% at 85% 0%, rgba(31,138,124,.18), transparent 60%), linear-gradient(180deg, #0a2a26, #071d1a)",
        }}
      />
      <div className="relative mx-auto w-[92%] max-w-[1200px]">
        <div className="mb-12 max-w-[680px] sm:mb-16">
          <Reveal>
            <Eyebrow>LifeTap Tags</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-5 text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.08] tracking-tight text-mint">
              Carry your medical ID, however you live.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
              Three NFC form factors built for Philippine weather, sport, and everyday wear. Pick
              yours and place an order — we&apos;ll follow up by email to confirm details and
              delivery.
            </p>
          </Reveal>
        </div>

        <ProductGrid products={products} />
      </div>
    </section>
  );
}
