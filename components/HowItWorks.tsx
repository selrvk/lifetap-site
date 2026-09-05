"use client";

import { useState } from "react";
import {
  UserCircle2,
  Nfc,
  CloudUpload,
  ShieldCheck,
  ScanLine,
  ClipboardList,
  PhoneCall,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const CIVILIAN_STEPS: Step[] = [
  {
    icon: UserCircle2,
    title: "Create your profile",
    description: "Add your blood type, allergies, conditions, medications, and next of kin in 5 quick steps.",
  },
  {
    icon: Nfc,
    title: "Write to your tag",
    description: "Tap a LifeTap keychain, wristband, or wallet card to write your profile. Carry it always.",
  },
  {
    icon: CloudUpload,
    title: "Sync to the cloud",
    description: "Your encrypted backup lives in the cloud — restore on any device with a phone OTP.",
  },
  {
    icon: ShieldCheck,
    title: "Stay in control",
    description: "Choose what's public, withdraw consent anytime, delete your account in three taps.",
  },
];

const RESPONDER_STEPS: Step[] = [
  {
    icon: ScanLine,
    title: "Tap the victim's tag",
    description: "Open LifeTap, hold your phone near the tag — full medical profile loads in under a second.",
  },
  {
    icon: ClipboardList,
    title: "Build a disaster report",
    description: "Start a named report — every scan auto-adds the victim. Works fully offline.",
  },
  {
    icon: PhoneCall,
    title: "Alert next of kin",
    description: "Send instant SMS to family with location and time — one tap, all kin numbers in parallel.",
  },
  {
    icon: LayoutDashboard,
    title: "Sync to LGU dashboard",
    description: "Reports auto-sync when online. Admins see them on the city-scoped LGU dashboard.",
  },
];

export default function HowItWorks() {
  const [tab, setTab] = useState<"civilian" | "responder">("civilian");
  const steps = tab === "civilian" ? CIVILIAN_STEPS : RESPONDER_STEPS;

  return (
    <section id="how" className="py-20 sm:py-28">
      <div className="mx-auto w-[92%] max-w-[1200px]">
        <div className="mb-10 max-w-[760px] sm:mb-14">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-tight text-mint">
              Two sides. One tap.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
              LifeTap serves civilians and responders from the same app. Your role activates
              automatically — no separate downloads.
            </p>
          </Reveal>
        </div>

        <Reveal className="mb-10 inline-flex rounded-full border border-white/10 bg-ink-soft/60 p-1.5 shadow-sm2">
          <div role="tablist" aria-label="How it works" className="flex">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "civilian"}
              onClick={() => setTab("civilian")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                tab === "civilian" ? "bg-mint-accent text-ink" : "text-mint/60 hover:text-mint"
              }`}
            >
              For Civilians
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "responder"}
              onClick={() => setTab("responder")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                tab === "responder" ? "bg-mint-accent text-ink" : "text-mint/60 hover:text-mint"
              }`}
            >
              For Responders
            </button>
          </div>
        </Reveal>

        <div
          key={tab}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="tabpanel"
        >
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="reveal in-view rounded-xl2 border border-white/10 bg-ink-soft/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-md2"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-mint-accent">
                <span className="h-px w-6 bg-mint-accent/40" />
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-mint-accent/20 to-teal-bright/10 text-mint-accent">
                <step.icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </div>
              <h3 className="mb-1.5 text-[17px] font-bold text-mint">{step.title}</h3>
              <p className="text-sm leading-relaxed text-mint/60">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
