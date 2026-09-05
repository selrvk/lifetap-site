"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";

const QA = [
  {
    q: "What happens if I lose my NFC tag?",
    a: "Your profile lives encrypted in the cloud. Restore it on any device with a phone OTP, then write it onto a new tag in seconds.",
  },
  {
    q: "Is my medical data safe?",
    a: "Yes. Data is stored in iOS-encrypted storage on-device, in row-level-secured Postgres in the cloud, and only ever shown in full to verified LGU personnel. Civilians see only what you make public.",
  },
  {
    q: "Do I need a LifeTap tag to use the app?",
    a: "No — you can keep your profile in the cloud and show your Emergency ID card. But a physical NFC tag is what makes you findable when you can't speak.",
  },
  {
    q: "Does it work without internet?",
    a: "Reading and writing tags is fully offline. Cloud sync happens automatically when you're back online — including responder disaster reports.",
  },
  {
    q: "How does an LGU get on board?",
    a: "Reach out via the contact link in the footer. We onboard medics, responders, and DRRMO staff to the dashboard with city-scoped permissions and full audit logging.",
  },
  {
    q: "When will Android and tags ship?",
    a: 'Android is in active development. Tags (keychain, wristband, wallet card) are open for pre-order now — visit the Products page to reserve yours.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-[92%] max-w-[1200px]">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <Reveal className="mb-3.5 flex justify-center">
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-tight text-mint">
              Questions, answered.
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto flex max-w-[820px] flex-col gap-2.5">
          {QA.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? "border-white/20 bg-ink-soft/60" : "border-white/10 bg-ink-soft/25"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-semibold text-mint sm:text-base"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      {item.q}
                      <span
                        className={`grid h-7 w-7 flex-shrink-0 place-items-center rounded-full transition-all duration-300 ${
                          isOpen ? "rotate-45 bg-mint-accent text-ink" : "bg-white/[0.06] text-mint"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="max-w-[64ch] px-5 pb-5 text-[15px] leading-relaxed text-mint/60">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
