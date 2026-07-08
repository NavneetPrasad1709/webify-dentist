const SERVICES: {
  lines: [string, string];
  num: string;
  img: string;
  width: number;
  height: number;
}[] = [
  { lines: ["Dental", "Veneers"], num: "01", img: "/images/svc-veneers.jpg", width: 1130, height: 850 },
  { lines: ["Dental", "Crowns"], num: "02", img: "/images/svc-crowns.jpg", width: 1000, height: 750 },
  { lines: ["Teeth", "Whitening"], num: "03", img: "/images/svc-whitening.jpg", width: 1000, height: 750 },
  { lines: ["Dental", "Implants"], num: "04", img: "/images/svc-implants.jpg", width: 1000, height: 750 },
];

export default function SmileGallery() {
  return (
    <section id="smile-gallery" className="px-[18px] pb-[11px]">
      {/* Bento grid: white cards column | slim accent column | main photo */}
      <div className="grid grid-cols-1 gap-[11px] lg:grid-cols-[39.6%_9.2%_1fr]">
        {/* Left column */}
        <div className="flex flex-col gap-[11px]">
          {/* Left top card */}
          <div
            data-reveal
            className="flex min-h-[280px] flex-col justify-between rounded-[24px] bg-[#fdfdfd] px-[35px] pb-[28px] pt-[60px] lg:h-[330px] lg:min-h-0"
          >
            <div>
              <h2 className="text-[32px] font-medium leading-none tracking-[-0.02em] text-[#111]">
                Smile Gallery
              </h2>
              <p className="mt-4 max-w-[36ch] text-[16px] leading-[1.5] text-[#555]">
                Real transformations from veneers, whitening and complete smile
                makeovers, designed, crafted and fitted entirely
                in-house.
              </p>
            </div>
            <p className="kicker">Our cosmetic dental work</p>
          </div>

          {/* Left bottom card */}
          <div
            data-reveal
            className="rounded-[24px] bg-[#fdfdfd] px-[35px] py-[48px] lg:h-[330px] lg:py-[16px]"
          >
            <h3 className="text-[clamp(66px,7.5vw,112px)] font-medium leading-[0.84] tracking-[-0.03em] text-[#050505]">
              Smile
              <br />
              makeover
            </h3>
          </div>
        </div>

        {/* Slim accent column (desktop only) - review card + clinic slice */}
        <div data-reveal-stagger="0.09" className="hidden flex-col gap-[11px] lg:flex">
          <div className="flex h-[330px] flex-col justify-between rounded-[24px] bg-[#b40008] p-[20px] text-white">
            <p className="text-[35px] font-medium leading-none tracking-[-0.02em]">
              4.9&#9733;
            </p>
            <p className="text-[15px] leading-[1.4] text-white/80">
              Loved by 800+ patients
            </p>
          </div>
          <div className="h-[330px] overflow-hidden rounded-[24px]">
            <img
              src="/images/svc-crowns.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width={1000}
              height={750}
              data-zoom
              className="h-full w-full object-cover object-left"
            />
          </div>
        </div>

        {/* Right photo card */}
        <div
          data-reveal
          className="relative h-[480px] overflow-hidden rounded-[24px] lg:h-[671px]"
        >
          <img
            src="/images/gallery-face.jpg"
            alt="Smiling woman after a smile makeover"
            loading="lazy"
            decoding="async"
            width={1600}
            height={1563}
            data-zoom
            className="h-full w-full object-cover object-[center_22%]"
          />
          {/* Bottom scrim keeps the white caption legible over the photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/35 to-transparent"
          />
          {/* Caption (DOM - no longer baked into the photo). Sits above the
              Call Us pill below lg so the two never overlap on narrow cards. */}
          <p className="absolute bottom-[112px] left-[26px] text-[16px] leading-[1.45] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.35)] lg:bottom-[34px] lg:left-[32px]">
            If you want a gorgeous smile,
            <br />
            call us to ask about a smile makeover.
          </p>
          <a
            href="tel:+12015550117"
            className="absolute bottom-[31px] right-[34px] flex h-[64px] w-[150px] items-center justify-center rounded-full bg-white text-[18px] font-medium text-[#111] transition-transform duration-200 ease-out hover:scale-105"
          >
            Call Us
          </a>
        </div>
      </div>

      {/* Services row - image cards with scrims */}
      <div
        data-reveal-stagger="0.09"
        className="mt-[11px] grid grid-cols-1 gap-[11px] sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.map((card) => (
          <div
            key={card.num}
            className="group relative h-[220px] overflow-hidden rounded-[20px] lg:h-[285px]"
          >
            <img
              src={card.img}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width={card.width}
              height={card.height}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            {/* Scrim keeps the white text legible over the photo */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/10"
            />
            <div className="relative p-6">
              <h4 className="text-[35px] font-medium leading-[1.08] tracking-[-0.02em] text-white lg:text-[41px]">
                {card.lines[0]}
                <br />
                {card.lines[1]}
              </h4>
            </div>
            <span className="absolute bottom-5 right-5 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/80 bg-black/20 text-[14px] text-white">
              {card.num}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
