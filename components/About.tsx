const CHECKLIST: string[] = [
  "Digital X-rays & 3D imaging",
  "Painless anesthesia",
  "0% financing plans",
  "Multilingual staff",
];

function CheckMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="px-[18px] pb-[11px]">
      <div className="grid grid-cols-1 gap-[11px] lg:grid-cols-2">
        {/* Left photo card */}
        <div className="aspect-[16/11] overflow-hidden rounded-[24px]">
          <img
            src="/images/about-dentist.jpg"
            alt="Dentist gently treating a patient in a modern operatory"
            loading="lazy"
            decoding="async"
            width={1600}
            height={1100}
            data-zoom=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right text card */}
        <div className="flex flex-col rounded-[24px] bg-[#f9f8f9] px-[26px] py-[36px] sm:px-[35px] lg:py-[44px]">
          <p className="kicker" data-reveal="up">
            About our clinic
          </p>
          <h2
            data-reveal="up"
            className="mt-[16px] text-[clamp(50px,5.5vw,88px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
          >
            Modern care,
            <br />
            human touch
          </h2>
          <p
            data-reveal="up"
            data-reveal-delay="0.08"
            className="mt-[24px] max-w-[54ch] text-[17px] leading-[1.55] text-[#1a1a1a]"
          >
            Our West New York clinic pairs the latest digital equipment with a
            calm, gentle chairside approach, so even nervous patients feel at
            ease. Transparent, upfront pricing means you always know exactly
            what your treatment costs before we begin.
          </p>
          <ul
            data-reveal-stagger="0.07"
            className="mt-[28px] grid grid-cols-1 gap-x-[18px] gap-y-[14px] sm:grid-cols-2"
          >
            {CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-[12px] text-[16px] text-[#1a1a1a]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#e4e2e5] text-[#050505]"
                >
                  <CheckMark className="h-[12px] w-[12px]" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div
            data-reveal
            className="mt-[28px] border-t border-[#e9e7ea] pt-[24px]"
          >
            <p className="text-[14px] text-[#777]">We accept most PPO plans</p>
            <ul className="mt-[12px] flex flex-wrap gap-[8px]">
              {["Delta Dental", "Cigna", "Aetna", "MetLife", "Guardian"].map(
                (plan) => (
                  <li
                    key={plan}
                    className="rounded-full border border-[#e0dee1] bg-white px-[14px] py-[7px] text-[14px] font-medium text-[#444]"
                  >
                    {plan}
                  </li>
                )
              )}
            </ul>
          </div>
          <a
            href="#team"
            data-reveal="up"
            className="mt-[26px] inline-flex min-h-[44px] w-fit items-center gap-[8px] text-[17px] font-medium text-[#050505] underline-offset-4 transition-colors duration-200 ease-out hover:text-[#b40008] hover:underline"
          >
            Meet the team
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[14px] w-[14px]"
              aria-hidden="true"
            >
              <path d="M4 12 12 4" />
              <path d="M5.5 4H12v6.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
