const TESTIMONIALS: {
  quote: string;
  name: string;
  treatment: string;
  initials: string;
}[] = [
  {
    quote:
      "I avoided dentists for a decade. One visit here and I finally understood what painless dentistry means. My implant feels like my own tooth.",
    name: "Robert M.",
    treatment: "Dental Implant",
    initials: "RM",
  },
  {
    quote:
      "Dr. Hernandez redesigned my smile with veneers in two visits. I can't stop smiling in photos now.",
    name: "Angela T.",
    treatment: "Veneers",
    initials: "AT",
  },
  {
    quote:
      "They took my son in the same morning he chipped his tooth at practice. Kind, fast, and honest about costs.",
    name: "Priya S.",
    treatment: "Emergency Visit",
    initials: "PS",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="px-[18px] pb-[11px]">
      {/* Header card - white card, kicker + huge two-line headline pattern */}
      <div className="rounded-[24px] bg-[#f9f8f9] px-[24px] py-[44px] lg:px-[35px] lg:py-[52px]">
        <p className="kicker mb-[20px]" data-reveal>
          Patient stories
        </p>
        <div className="flex flex-col items-start gap-[24px] lg:flex-row lg:items-end lg:justify-between">
          <h2
            data-reveal
            className="text-[clamp(46px,6.5vw,96px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
          >
            Smiles that
            <br />
            speak for us
          </h2>
          <p
            data-reveal
            data-reveal-delay="0.1"
            className="inline-flex items-center gap-[10px] rounded-full border border-[#e0dee1] bg-white px-[18px] py-[10px]"
          >
            <span
              aria-hidden="true"
              className="text-[14px] leading-none tracking-[2px] text-[#b40008]"
            >
              ★★★★★
            </span>
            <span className="text-[15px] font-medium text-[#1a1a1a]">
              <span className="sr-only">Rated </span>4.9 on Google &middot; 800+
              reviews
            </span>
          </p>
        </div>
      </div>

      {/* Quote cards - first card carries the red accent */}
      <div
        data-reveal-stagger="0.09"
        className="mt-[11px] grid grid-cols-1 gap-[11px] lg:grid-cols-3"
      >
        {TESTIMONIALS.map((t, i) => {
          const accent = i === 0;
          return (
            <figure
              key={t.name}
              className={`flex flex-col rounded-[20px] p-7 ${
                accent ? "bg-[#b40008]" : "bg-[#f9f8f9]"
              }`}
            >
              <p
                className={`text-[16px] leading-none tracking-[2px] ${
                  accent ? "text-white" : "text-[#b40008]"
                }`}
              >
                <span aria-hidden="true">★★★★★</span>
                <span className="sr-only">Rated 5 out of 5 stars</span>
              </p>
              <blockquote
                className={`mt-[18px] text-[18px] leading-relaxed ${
                  accent ? "text-white" : "text-[#1a1a1a]"
                }`}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-[12px] pt-[24px]">
                <span
                  aria-hidden="true"
                  className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-[15px] font-medium ${
                    accent
                      ? "bg-white/20 text-white"
                      : "bg-[#e4e2e5] text-[#1a1a1a]"
                  }`}
                >
                  {t.initials}
                </span>
                <span className="flex flex-col">
                  <span
                    className={`text-[16px] font-medium ${
                      accent ? "text-white" : "text-[#111]"
                    }`}
                  >
                    {t.name}
                  </span>
                  <span
                    className={`text-[14px] ${
                      accent ? "text-white/70" : "text-[#6b6b6b]"
                    }`}
                  >
                    {t.treatment}
                  </span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
