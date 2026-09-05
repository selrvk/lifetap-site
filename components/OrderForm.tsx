"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Mail, Copy, Check } from "lucide-react";
import type { Product } from "@/lib/products";
import { SITE } from "@/lib/config";

type Delivery = "Delivery" | "Pickup";

export default function OrderForm({
  products,
  initialProductId,
}: {
  products: Product[];
  initialProductId?: string;
}) {
  const defaultProductId =
    (initialProductId && products.some((p) => p.id === initialProductId) && initialProductId) ||
    products[0]?.id ||
    "";

  const [productId, setProductId] = useState(defaultProductId);
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState<Delivery>("Delivery");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const product = products.find((p) => p.id === productId);

  const emailBody = useMemo(() => {
    return [
      `Product: ${product?.name ?? "—"}`,
      `Quantity: ${quantity}`,
      `Name: ${fullName || "—"}`,
      `Email: ${email || "—"}`,
      `Phone: ${phone || "—"}`,
      `Delivery/Pickup: ${delivery}`,
      `Address: ${delivery === "Delivery" ? address || "—" : "N/A (pickup)"}`,
      `Notes: ${notes || "—"}`,
    ].join("\n");
  }, [product, quantity, fullName, email, phone, delivery, address, notes]);

  const mailtoHref = useMemo(() => {
    const subject = `LifeTap Product Order - ${product?.name ?? "LifeTap Tag"}`;
    return `mailto:${SITE.orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      emailBody
    )}`;
  }, [product, emailBody]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(emailBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — the textarea fallback below still shows the details
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/12 bg-ink-soft/50 px-4 py-3 text-[15px] text-mint placeholder:text-mint/35 outline-none transition-colors focus:border-mint-accent/50";
  const labelClass = "mb-1.5 block text-sm font-medium text-mint/80";

  return (
    <div className="rounded-xl3 border border-white/10 bg-ink-soft/30 p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="product" className={labelClass}>
            Product
          </label>
          <select
            id="product"
            className={inputClass}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
          >
            {products.map((p) => (
              <option key={p.id} value={p.id} className="bg-ink text-mint">
                {p.name} — {p.price}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className={labelClass}>
            Quantity
          </label>
          <input
            id="quantity"
            type="number"
            min={1}
            max={20}
            className={inputClass}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
            required
          />
        </div>

        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            className={inputClass}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Juan Dela Cruz"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            className={inputClass}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+63 9XX XXX XXXX"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>Delivery or pickup</span>
          <div className="flex gap-3">
            {(["Delivery", "Pickup"] as Delivery[]).map((option) => (
              <label
                key={option}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                  delivery === option
                    ? "border-mint-accent/50 bg-mint-accent/10 text-mint"
                    : "border-white/12 bg-ink-soft/50 text-mint/60"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={option}
                  checked={delivery === option}
                  onChange={() => setDelivery(option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {delivery === "Delivery" && (
          <div className="sm:col-span-2">
            <label htmlFor="address" className={labelClass}>
              Delivery address
            </label>
            <textarea
              id="address"
              className={inputClass}
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/unit no., street, barangay, city, province"
              required={delivery === "Delivery"}
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>
            Additional notes <span className="font-normal text-mint/40">(optional)</span>
          </label>
          <textarea
            id="notes"
            className={inputClass}
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Anything else we should know?"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-mint-accent px-6 py-3.5 text-[15px] font-semibold text-ink shadow-md2 transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
          >
            <Mail className="h-[18px] w-[18px]" />
            Send order via email
          </button>
        </div>
      </form>

      {submitted && (
        <div className="mt-6 rounded-xl border border-white/12 bg-ink/50 p-5 text-sm leading-relaxed text-mint/70">
          <p>
            Your email app should have opened with your order pre-filled. If nothing happened —
            some browsers block this — copy the details below and send them yourself to{" "}
            <a href={`mailto:${SITE.orderEmail}`} className="font-semibold text-mint-accent underline underline-offset-2">
              {SITE.orderEmail}
            </a>
            .
          </p>
          <div className="mt-4 flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-ink-soft/50 p-4">
            <pre className="whitespace-pre-wrap break-words font-mono text-xs text-mint/70">{emailBody}</pre>
            <button
              type="button"
              onClick={handleCopy}
              className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-mint transition-colors hover:bg-white/5"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
