function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12 12 4" />
      <path d="M5.5 4H12v6.5" />
    </svg>
  );
}

export default function ImplantSection() {
  return (
    <section
      id="implant-dentistry"
      className="relative w-full px-[18px] pb-[12px] pt-[11px]"
    >
      <div className="flex flex-col gap-[14px] lg:flex-row lg:justify-between lg:gap-0">
        {/* ------------------------------------------------ LEFT column */}
        <div className="flex w-full flex-col gap-[14px] lg:w-[49.5%] lg:gap-[11px]">
          {/* 1. Headline card */}
          <div className="relative h-[300px] rounded-[24px] bg-[#f9f8f9] lg:h-[320px]">
            <h2
              data-reveal
              className="px-[35px] pt-[30px] text-[clamp(66px,7.9vw,118px)] font-medium leading-[0.83] tracking-[-0.03em] text-[#050505]"
            >
              Implant
              <br />
              Dentistry
            </h2>
            <p
              data-reveal
              className="kicker absolute bottom-[34px] left-[35px]"
            >
              Restore Missing Teeth
            </p>
          </div>

          {/* 2. Two clinic photo cards: X-ray review + treatment room */}
          <div className="grid h-[200px] grid-cols-2 gap-[14px] sm:h-[260px] lg:h-[298px] lg:gap-[11px]">
            <div className="overflow-hidden rounded-[20px]">
              <img
                src="/images/implant-a.jpg"
                alt="Dentist reviewing tooth X-rays before implant treatment"
                data-parallax="7"
                loading="lazy"
                decoding="async"
                width={1224}
                height={1067}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[20px]">
              <img
                src="/images/implant-b.jpg"
                alt="Modern clinic treatment room with a teal dental chair"
                data-parallax="7"
                loading="lazy"
                decoding="async"
                width={1210}
                height={1069}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* 3. Consultation card */}
          <div
            data-reveal
            className="relative h-[280px] rounded-[24px] bg-[#e4e2e5] lg:h-[298px]"
          >
            <p className="kicker absolute left-[30px] top-[80px] lg:top-[114px]">
              Consultation
            </p>
            <h3 className="absolute bottom-[26px] left-[30px] text-[27px] font-medium leading-[1.08] tracking-[-0.03em] text-[#0a0a0a] sm:text-[35px] lg:text-[43px]">
              Dental
              <br />
              Restoration
              <br />
              Services
            </h3>
            <a
              href="tel:+12015550117"
              className="absolute bottom-[16px] right-[16px] flex h-[52px] w-[130px] items-center justify-center rounded-full bg-white text-[16px] font-medium text-[#111] transition-transform duration-200 ease-out hover:scale-105 sm:h-[64px] sm:w-[170px] sm:text-[18px] lg:bottom-[23px] lg:right-[26px] lg:h-[81px] lg:w-[208px]"
            >
              Book Online
            </a>
          </div>
        </div>

        {/* ------------------------------------------------ RIGHT photo column
            574px wide at the 1440 design (40.9% of the inner width), separated
            from the left column by a wide white gutter. The overlay cards live
            in this relative wrapper so the white one can extend 90px LEFT of
            the photo onto the page bg. */}
        <div className="relative w-full lg:w-[40.9%]">
          <div className="relative aspect-[510/835] w-full overflow-hidden rounded-[24px]">
            <img
              src="/images/blonde-woman.jpg"
              alt="Smiling woman with a bright, healthy smile after dental implant treatment"
              data-zoom
              loading="lazy"
              decoding="async"
              width={651}
              height={1067}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          {/* White overlay card - juts out left of the photo onto the page bg
              on desktop, sitting across the photo's bottom-left corner. */}
          <div
            data-reveal
            data-reveal-delay="0.1"
            className="absolute bottom-[2%] left-0 top-[72.1%] w-[45%] rounded-[20px] bg-white lg:left-[-90px] lg:w-[calc(38.6%+90px)]"
          >
            <h3 className="pl-[16px] pr-[10px] pt-[22px] text-[clamp(19px,1.95vw,32px)] font-medium leading-[1.16] tracking-[-0.02em] text-[#111]">
              The Process
              <br />
              of Installing
              <br />
              Implants
            </h3>
            <a
              href="tel:+12015550117"
              aria-label="Learn about the process of installing implants"
              className="absolute bottom-[19px] right-[24px] flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[#e0e0e0] text-[#111] transition-transform duration-200 ease-out hover:scale-105"
            >
              <ArrowUpRight className="h-[16px] w-[16px]" />
            </a>
          </div>

          {/* Frosted overlay card over the photo's bottom-right corner */}
          <div
            data-reveal
            data-reveal-delay="0.2"
            className="absolute bottom-[2%] left-[48%] right-[4.1%] top-[72.1%] overflow-hidden rounded-[20px] bg-white/20 backdrop-blur-md lg:left-[39.8%]"
          >
            {/* Subtle scrim keeps the white text legible over light skin/hair */}
            <div className="absolute inset-x-0 top-0 h-[65%] bg-gradient-to-b from-black/25 to-transparent" />
            <h3 className="relative pl-[26px] pr-[12px] pt-[22px] text-[clamp(19px,1.95vw,32px)] font-medium leading-[1.16] tracking-[-0.02em] text-white">
              Caring
              <br />
              for Dental
              <br />
              Implants
            </h3>
            <a
              href="tel:+12015550117"
              aria-label="Learn about caring for dental implants"
              className="absolute bottom-[19px] right-[24px] flex h-[56px] w-[56px] items-center justify-center rounded-full border border-white/80 bg-black/15 text-white transition-transform duration-200 ease-out hover:scale-105"
            >
              <ArrowUpRight className="h-[16px] w-[16px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
