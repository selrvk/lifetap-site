import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { SITE } from "@/lib/config";

const REQUIREMENTS = ["Requires iOS 16+", "NFC-capable iPhone", "Android coming soon"];

export default function DownloadSection() {
  return (
    <section id="download" className="py-20 sm:py-28">
      <div className="mx-auto w-[92%] max-w-[1200px]">
        <Reveal>
          <div
            className="relative grid gap-10 overflow-hidden rounded-xl3 p-8 shadow-lg2 sm:p-12 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-12 lg:p-16"
            style={{ background: "linear-gradient(155deg, #0c352f 0%, #094b4d 100%)" }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background: "radial-gradient(60% 80% at 100% 0%, rgba(31,138,124,.35), transparent 60%)",
              }}
            />
            <div className="relative">
              <Eyebrow className="border-mint-accent/20 bg-mint-accent/10">
                Available now · iOS · Philippines
              </Eyebrow>
              <h2 className="mt-5 text-[clamp(26px,4vw,42px)] font-extrabold leading-[1.12] tracking-tight text-mint">
                Download LifeTap and set up in 5 minutes.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-mint/70 sm:text-base">
                Free for civilians. Personnel access is granted by your LGU admin. NFC tag sold
                separately — works with any LifeTap-compatible tag.
              </p>

              <div className="mt-8">
                <Link
                  href={SITE.appStoreUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-3.5 rounded-2xl border border-white/10 bg-black px-5 py-3.5 text-white transition-transform hover:-translate-y-0.5"
                >
                  <AppleIcon className="h-7 w-7" />
                  <span>
                    <span className="block text-[11px] tracking-wide opacity-85">Download on the</span>
                    <span className="block text-lg font-semibold leading-tight tracking-tight">
                      App Store
                    </span>
                  </span>
                </Link>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] text-mint/55">
                {REQUIREMENTS.map((r) => (
                  <li key={r} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-mint-accent" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <PhoneMock />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[9/19] w-[min(260px,80%)] rounded-[42px] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]"
      style={{
        background: "linear-gradient(180deg, #0a2422, #061a18)",
        boxShadow: "0 40px 80px -30px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.06)",
      }}
    >
      <div className="absolute left-1/2 top-2 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-2xl bg-black" />
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-5 rounded-[34px]"
        style={{ background: "radial-gradient(80% 50% at 50% 0%, #15645a, #0a2a26 70%)" }}
      >
        <div className="text-[11px] uppercase tracking-[0.18em] text-mint/60">Ready to scan</div>
        <div
          className="grid h-[130px] w-[130px] animate-scanPulse place-items-center rounded-full"
          style={{ background: "radial-gradient(120% 120% at 30% 20%, #1c8175, #094b4d)" }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-12 w-12 text-mint"
          >
            <path d="M3 11a16 16 0 0 1 18 0" />
            <path d="M6 14a11 11 0 0 1 12 0" />
            <path d="M9 17a6 6 0 0 1 6 0" />
            <circle cx="12" cy="20" r="1.2" fill="currentColor" />
          </svg>
        </div>
        <div className="text-lg font-bold tracking-tight text-mint">Hold near tag</div>
      </div>
    </div>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.365 1.43c0 1.14-.42 2.21-1.12 3.02-.76.88-1.99 1.55-3.21 1.46-.14-1.13.41-2.31 1.13-3.05.81-.84 2.18-1.46 3.2-1.43ZM20.5 17.05c-.55 1.27-.81 1.84-1.52 2.96-.99 1.56-2.39 3.5-4.13 3.51-1.55.02-1.95-1-4.06-.99-2.11.01-2.55.99-4.1.97-1.74-.02-3.06-1.78-4.05-3.34C-.05 16.06-.34 11.4 1.4 8.99c1.24-1.71 3.19-2.71 5.02-2.71 1.86 0 3.03 1.02 4.57 1.02 1.49 0 2.4-1.02 4.55-1.02 1.62 0 3.34.88 4.56 2.4-4.01 2.2-3.36 7.93.4 9.37Z" />
    </svg>
  );
}
