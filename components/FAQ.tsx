"use client";

import { useState } from "react";

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: "Do you accept insurance?",
    answer:
      "We accept most major PPO plans and file claims for you; we'll verify your coverage before treatment.",
  },
  {
    question: "I haven't seen a dentist in years. Will I be judged?",
    answer:
      "Never. We meet you where you are with a no-lecture policy and a gentle first visit.",
  },
  {
    question: "How much does an implant cost?",
    answer:
      "Single implants start at $2,900 all-inclusive; we offer 0% financing over 12 to 24 months.",
  },
  {
    question: "Do you treat children?",
    answer:
      "Yes, ages 3 and up, with a dedicated kids' first-visit program.",
  },
  {
    question: "What if I have a dental emergency?",
    answer:
      "Call (201) 555-0117 any time; we reserve same-day slots for emergencies.",
  },
  {
    question: "Is teeth whitening safe?",
    answer:
      "Yes. Our dentist-supervised Zoom whitening protects enamel and lasts 1 to 3 years.",
  },
];

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 5.5 8 10.5 13 5.5" />
    </svg>
  );
}

export default function FAQ() {
  // Single-open accordion; first item open on load. null = all closed.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-[18px] pb-[11px]">
      {/* Header card - white card, kicker + huge two-line headline pattern */}
      <div className="rounded-[24px] bg-[#f9f8f9] px-[24px] py-[44px] lg:px-[35px] lg:py-[52px]">
        <p className="kicker mb-[20px]" data-reveal>
          Good to know
        </p>
        <h2
          data-reveal
          className="text-[clamp(46px,6.5vw,96px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
        >
          Questions,
          <br />
          answered
        </h2>
      </div>

      {/* Accordion - single column */}
      <div
        data-reveal-stagger="0.06"
        className="mt-[11px] flex flex-col gap-[11px]"
      >
        {FAQ_ITEMS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.question} className="rounded-[20px] bg-[#fdfdfd]">
              <h3>
                <button
                  type="button"
                  id={`faq-trigger-${i}`}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-[16px] px-[24px] py-[18px] text-left lg:px-[30px]"
                >
                  <span className="text-[18px] font-medium leading-snug text-[#111] lg:text-[20px]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#cfcfcf] text-[#333] transition-transform duration-200 ease-out motion-reduce:transition-none ${
                      open ? "rotate-180" : ""
                    }`}
                  >
                    <Chevron className="h-[14px] w-[14px]" />
                  </span>
                </button>
              </h3>
              {/* Height animation via the grid-template-rows 0fr/1fr trick -
                  the browser interpolates the fraction, so we never animate
                  a raw height value frame by frame. */}
              {/* Collapsed panels also get visibility:hidden (delayed to the
                  end of the 300ms collapse) so assistive tech doesn't read
                  clipped answers that aria-expanded says are closed. */}
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-trigger-${i}`}
                className={`grid ease-out motion-reduce:transition-none ${
                  open
                    ? "visible grid-rows-[1fr] [transition:grid-template-rows_300ms]"
                    : "invisible grid-rows-[0fr] [transition:grid-template-rows_300ms,visibility_0s_300ms]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[70ch] px-[24px] pb-[22px] text-[16px] leading-[1.55] text-[#555] lg:px-[30px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
