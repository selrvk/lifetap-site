import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import OrderForm from "@/components/OrderForm";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Order",
  description: "Order a LifeTap NFC tag — sent straight to our team over email.",
};

export default function OrderPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const productParam = searchParams.product;
  const initialProductId = Array.isArray(productParam) ? productParam[0] : productParam;

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 40% at 15% 0%, rgba(31,138,124,.18), transparent 60%), linear-gradient(180deg, #0a2a26, #071d1a)",
        }}
      />
      <div className="relative mx-auto w-[92%] max-w-[720px]">
        <div className="mb-10 sm:mb-14">
          <Reveal>
            <Eyebrow>Order</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-5 text-[clamp(30px,4.5vw,46px)] font-extrabold leading-[1.1] tracking-tight text-mint">
              Reserve your LifeTap tag.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-relaxed text-mint/70">
              Fill in the details below. Submitting opens your email app with everything filled
              in — just hit send and our team will confirm pricing, delivery, and payment.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <OrderForm products={products} initialProductId={initialProductId} />
        </Reveal>
      </div>
    </section>
  );
}
