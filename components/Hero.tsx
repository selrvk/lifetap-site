import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe2, WifiOff } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { SITE } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-20 lg:pb-40 lg:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, rgba(31,138,124,.25), transparent 60%), radial-gradient(50% 40% at 10% 30%, rgba(124,224,201,.10), transparent 60%), linear-gradient(180deg, #0a2a26, #071d1a)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, #000 30%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-[92%] max-w-[1200px] items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>Live in the Philippines · iOS</Eyebrow>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="mt-5 text-balance text-[clamp(38px,7vw,72px)] font-extrabold leading-[1.05] tracking-tight text-mint">
              <span className="relative inline-block">
                Tap.
                <span
                  aria-hidden
                  className="absolute inset-x-[-2%] bottom-[0.05em] -z-10 h-[0.18em] origin-left scale-x-0 rounded bg-mint-accent/25 [animation:strokeIn_1.1s_.6s_cubic-bezier(.22,1,.36,1)_forwards]"
                />
              </span>{" "}
              <span className="bg-gradient-to-r from-mint-accent via-teal-bright to-mint bg-clip-text text-transparent">
                Save.
              </span>{" "}
              Live.
              <br />
              A medical ID for when seconds matter.
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-5 max-w-[62ch] text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
              {SITE.description} First responders tap it and instantly see your blood type,
              allergies, conditions, and next of kin — even when you can&apos;t speak for yourself.
            </p>
          </Reveal>

          <Reveal delay={3} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={SITE.appStoreUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2.5 rounded-full bg-mint-accent px-6 py-3.5 text-[15px] font-semibold text-ink shadow-md2 transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <AppleIcon className="h-[18px] w-[18px]" />
              Get it on the App Store
            </Link>
            <Link
              href="/#how"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-semibold text-mint transition-colors hover:bg-white/5"
            >
              See how it works
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </Reveal>

          <Reveal delay={4} className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mint/55">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-mint-accent" /> DPA-compliant
            </span>
            <span className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-mint-accent" /> Built for Philippine LGUs
            </span>
            <span className="flex items-center gap-2">
              <WifiOff className="h-4 w-4 text-mint-accent" /> Works offline
            </span>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <NfcVisual />
        </Reveal>
      </div>
    </section>
  );
}

function NfcVisual() {
  return (
    <div
      aria-hidden
      className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center sm:max-w-[480px]"
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="absolute inset-0 m-auto h-full w-full animate-ripple rounded-full border border-teal-bright/40"
          style={{ animationDelay: `${i}s` }}
        />
      ))}

      <div className="absolute inset-0 animate-spinSlow">
        <span className="absolute left-1/2 top-[6%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-mint-accent shadow-[0_0_0_6px_rgba(124,224,201,.18),0_0_20px_rgba(124,224,201,.6)]" />
      </div>
      <div className="absolute inset-0 animate-spinSlower [animation-direction:reverse]">
        <span className="absolute bottom-[8%] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-mint-pale shadow-[0_0_0_6px_rgba(189,243,223,.18)]" />
      </div>

      <div
        className="relative z-[2] grid aspect-square w-[62%] animate-breathe place-items-center rounded-full"
        style={{
          background: "radial-gradient(120% 120% at 30% 20%, #1c8175, #094b4d 55%, #0a2a26)",
          boxShadow:
            "0 30px 80px -20px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.10), inset 0 -30px 60px rgba(0,0,0,.3), inset 0 30px 60px rgba(255,255,255,.05)",
        }}
      >
        <span className="absolute inset-[8%] animate-spinSlow rounded-full border border-dashed border-white/20" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[38%] w-[38%] text-mint drop-shadow-[0_6px_16px_rgba(0,0,0,.4)]"
        >
          <path d="M3 11a16 16 0 0 1 18 0" />
          <path d="M6 14a11 11 0 0 1 12 0" />
          <path d="M9 17a6 6 0 0 1 6 0" />
          <circle cx="12" cy="20" r="1.2" fill="currentColor" />
        </svg>
      </div>

      <FloatingChip
        className="left-[-4%] top-[8%]"
        delay="0.3s"
        avatarClass="bg-gradient-to-br from-teal-bright to-ink-soft"
        avatar="MR"
        label="Blood"
        value="O+"
      />
      <FloatingChip
        className="right-[-6%] bottom-[14%]"
        delay="1.1s"
        avatarClass="bg-gradient-to-br from-mint-pale to-teal"
        avatar="!"
        label="Allergy"
        value="Penicillin"
      />
      <FloatingChip
        className="bottom-[4%] left-[4%]"
        delay="2s"
        avatarClass="bg-gradient-to-br from-ink to-teal-bright"
        avatar="K"
        label="Next of kin"
        value="Ate Anna"
      />
    </div>
  );
}

function FloatingChip({
  className,
  delay,
  avatarClass,
  avatar,
  label,
  value,
}: {
  className: string;
  delay: string;
  avatarClass: string;
  avatar: string;
  label: string;
  value: string;
}) {
  return (
    <div
      className={`absolute z-[3] flex animate-float items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-soft/90 px-3.5 py-2.5 text-[13px] shadow-md2 backdrop-blur-sm sm:px-4 sm:py-3 ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold text-ink ${avatarClass}`}>
        {avatar}
      </span>
      <div>
        <div className="text-[10px] uppercase tracking-[0.08em] text-mint/55">{label}</div>
        <div className="font-bold text-mint">{value}</div>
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
