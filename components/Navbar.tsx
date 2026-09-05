"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/#what", label: "What it is" },
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/products", label: "Products" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 backdrop-blur-md ${
        scrolled ? "bg-ink/90 border-b border-white/10" : "bg-ink/60 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex w-[92%] max-w-[1200px] items-center justify-between py-3.5">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="LifeTap home">
          <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] bg-gradient-to-br from-teal-bright to-ink-soft shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)]">
            <Image src="/logo/lifetap-logo.png" alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
          </span>
          <span className="text-[17px]">LifeTap</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm text-mint/80 transition-colors hover:bg-white/5 hover:text-mint"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-full bg-mint-accent px-5 py-2.5 text-sm font-semibold text-ink shadow-md2 transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Order a tag
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-mint lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav
            className="mx-auto flex w-[92%] max-w-[1200px] flex-col gap-1 border-t border-white/10 pb-6 pt-4"
            aria-label="Mobile primary"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base text-mint/85 transition-colors hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-mint-accent px-5 py-3 text-sm font-semibold text-ink"
            >
              Order a tag
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
