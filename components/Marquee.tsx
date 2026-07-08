const ITEMS = [
  "Dental Implants",
  "Veneers",
  "Teeth Whitening",
  "Orthodontics",
  "Emergency Care",
  "Smile Makeovers",
];

function Star() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-[22px] w-[22px] shrink-0 fill-[#b40008] lg:h-[30px] lg:w-[30px]"
      aria-hidden="true"
    >
      <path d="M10 0c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10C5.4 9.4 9.4 5.4 10 0Z" />
    </svg>
  );
}

/** Infinite scrolling word band - pure CSS animation, GPU-composited. */
export default function Marquee() {
  const strip = (
    <div className="flex shrink-0 items-center gap-[40px] pr-[40px] lg:gap-[56px] lg:pr-[56px]">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-[40px] lg:gap-[56px]">
          <span className="whitespace-nowrap text-[41px] font-medium leading-none tracking-[-0.03em] text-[#dedcdf] lg:text-[68px]">
            {item}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-hidden="true"
      className="select-none overflow-hidden py-[34px] lg:py-[46px]"
    >
      <div className="marquee-track flex w-max motion-reduce:animate-none">
        {strip}
        {strip}
      </div>
    </section>
  );
}
