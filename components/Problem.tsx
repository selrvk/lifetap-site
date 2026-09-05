import { Nfc } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";

const STATS = [
  { num: "< 1s", label: "From tap to full medical profile" },
  { num: "100%", label: "Works offline at the scene" },
  { num: "DPA", label: "Privacy Act compliant by design" },
  { num: "LGU", label: "Trusted dashboard for medics & DRRMO" },
];

const FIELDS = [
  { l: "Blood", v: "O+" },
  { l: "Allergy", v: "Penicillin" },
  { l: "Condition", v: "Asthma" },
  { l: "City", v: "Quezon City" },
  { l: "Donor", v: "Yes" },
  { l: "Kin", v: "+63 917 ···" },
];

export default function Problem() {
  return (
    <section id="what" className="border-y border-white/10 bg-ink-soft/40 py-20 sm:py-28">
      <div className="mx-auto grid w-[92%] max-w-[1200px] items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-tight text-mint">
              When help arrives, your medical history shouldn&apos;t be a guess.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 max-w-[62ch] text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
              Every year, Filipinos are caught in typhoons, road accidents, and disasters where
              responders have no way to know if a victim is allergic to penicillin, on blood
              thinners, or has a pacemaker.{" "}
              <strong className="font-semibold text-mint">LifeTap closes that gap with a tap.</strong>
            </p>
          </Reveal>
          <Reveal delay={3} className="mt-8 grid grid-cols-2 gap-3.5">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl2 border border-white/10 bg-ink/40 p-5">
                <div className="text-[clamp(26px,4vw,38px)] font-extrabold tracking-tight text-mint">
                  {s.num}
                </div>
                <div className="mt-1 text-[13px] text-mint/55">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={2}>
          <TagCard />
        </Reveal>
      </div>
    </section>
  );
}

function TagCard() {
  return (
    <div
      className="relative overflow-hidden rounded-xl3 p-8 shadow-lg2 sm:p-9"
      style={{ background: "linear-gradient(160deg, #0a2a26 0%, #094b4d 100%)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 80% 0%, rgba(31,138,124,.35), transparent 60%), radial-gradient(40% 60% at 0% 100%, rgba(124,224,201,.18), transparent 60%)",
        }}
      />
      <div className="relative mb-10 flex items-start justify-between">
        <div>
          <div className="text-lg font-bold tracking-tight text-mint">Maria Reyes</div>
          <div className="mt-1 font-mono text-[11px] tracking-[0.1em] text-mint/55">LT · 8B3F · 2K9X</div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.08]">
          <Nfc className="h-5 w-5 text-mint-accent" strokeWidth={1.6} />
        </div>
      </div>
      <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3">
        {FIELDS.map((f) => (
          <div key={f.l}>
            <div className="mb-1.5 text-[10px] uppercase tracking-[0.12em] text-mint/55">{f.l}</div>
            <div className="font-semibold text-mint">{f.v}</div>
          </div>
        ))}
      </div>
      <div className="relative mt-9 inline-flex rounded-full border border-mint-accent/25 bg-mint-accent/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-mint-accent">
        EMERGENCY · VERIFIED
      </div>
    </div>
  );
}
