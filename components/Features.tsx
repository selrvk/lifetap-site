import {
  Nfc,
  Lock,
  CloudOff,
  ShieldCheck,
  PhoneCall,
  Fingerprint,
  LayoutDashboard,
  MapPin,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Nfc,
    title: "Sub-second NFC reads",
    description: "NDEF text payload, not a database query. Works without internet, without an account.",
  },
  {
    icon: Lock,
    title: "Encrypted on-device",
    description: "Sensitive data lives in iOS Keychain-backed encrypted storage — never plain JSON files.",
  },
  {
    icon: CloudOff,
    title: "Offline-first reports",
    description: "Build incident reports with no connection. Auto-syncs to the LGU dashboard when back online.",
  },
  {
    icon: ShieldCheck,
    title: "DPA-compliant by design",
    description: "Versioned consent, full audit log, right-to-erasure flow, and city-scoped data isolation.",
  },
  {
    icon: PhoneCall,
    title: "One-tap kin alerts",
    description: "Parallel SMS to all next of kin the moment a report is created. No copy-pasting numbers.",
  },
  {
    icon: Fingerprint,
    title: "Phone OTP auth",
    description: "No passwords. Every Filipino has a phone number — that's all you need to restore your profile.",
  },
  {
    icon: LayoutDashboard,
    title: "LGU admin dashboard",
    description: "Personnel-only dashboard with role-based access, audit log, and city-scoped reports.",
  },
  {
    icon: MapPin,
    title: "Designed in Filipino",
    description: "Barangay/city fields, +639 phone formatting, Philippine carrier-tested OTP delivery.",
  },
  {
    icon: CheckCircle2,
    title: "You're in control",
    description: "Toggle public visibility, withdraw consent, delete your account permanently — all in-app.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-[92%] max-w-[1200px]">
        <div className="mb-10 max-w-[760px] sm:mb-14">
          <Reveal>
            <Eyebrow>Features</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-tight text-mint">
              Engineered for the worst day of your life.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-[clamp(16px,1.6vw,19px)] leading-relaxed text-mint/70">
              Field-tested architecture: encrypted local storage, offline-first sync, and a privacy
              model built around the Philippine Data Privacy Act.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="group h-full rounded-xl2 border border-white/10 bg-ink-soft/30 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-mint-accent/25 hover:bg-ink-soft/50">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-mint-accent/10 text-mint-accent transition-colors group-hover:bg-mint-accent/20">
                  <feature.icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
                </div>
                <h3 className="mb-1.5 text-[17px] font-bold tracking-tight text-mint">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-mint/60">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
