import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { SITE } from "@/lib/config";

const PRODUCT_LINKS = [
  { href: "/#what", label: "What it is" },
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/products", label: "Tags" },
];

const GET_LINKS = [
  { href: SITE.appStoreUrl, label: "App Store (PH)", external: true },
  { href: "/order", label: "Order a tag" },
  { href: "/#faq", label: "FAQ" },
];

const LEGAL_LINKS = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Use" },
  { href: "#", label: "DPA Compliance" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-deep pb-8 pt-16 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(40% 60% at 100% 0%, rgba(31,138,124,.15), transparent 60%)",
        }}
      />
      <div className="relative mx-auto w-[92%] max-w-[1200px]">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="mb-3.5 flex items-center gap-2.5" aria-label="LifeTap home">
              <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] bg-gradient-to-br from-teal-bright to-ink-soft">
                <Image src="/logo/lifetap-logo.png" alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
              </span>
              <span className="text-lg font-bold text-mint">LifeTap</span>
            </Link>
            <p className="max-w-[38ch] text-[13px] leading-relaxed text-mint/50">
              A disaster-response medical ID system for Philippine LGUs. Tap. Save. Live.
            </p>
          </div>

          <FooterColumn title="Product" links={PRODUCT_LINKS} />
          <FooterColumn title="Get LifeTap" links={GET_LINKS} />
          <FooterColumn title="Legal" links={LEGAL_LINKS} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-mint/45">
          <span>© {new Date().getFullYear()} LifeTap. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-[#ff6b8b] text-[#ff6b8b]" /> in the Philippines.
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; external?: boolean }[];
}) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.06em] text-mint">{title}</h4>
      <ul className="flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener" : undefined}
              className="block py-1.5 text-sm text-mint/55 transition-colors hover:text-mint"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
