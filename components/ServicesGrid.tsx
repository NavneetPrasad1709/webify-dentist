const SERVICES: { num: string; title: string; description: string }[] = [
  {
    num: "01",
    title: "Preventive Care",
    description: "Cleanings, exams & sealants that stop problems early.",
  },
  {
    num: "02",
    title: "Cosmetic Dentistry",
    description: "Veneers, bonding & smile design.",
  },
  {
    num: "03",
    title: "Teeth Whitening",
    description: "In-office Zoom whitening, up to 8 shades brighter.",
  },
  {
    num: "04",
    title: "Dental Implants",
    description: "Permanent titanium roots with lifetime warranty.",
  },
  {
    num: "05",
    title: "Orthodontics",
    description: "Clear aligners & braces for all ages.",
  },
  {
    num: "06",
    title: "Emergency Care",
    description: "Same-day relief for pain, trauma & broken teeth.",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="px-[18px] pb-[11px]">
      {/* Header card - white card, kicker + huge two-line headline pattern */}
      <div className="rounded-[24px] bg-[#f9f8f9] px-[24px] py-[44px] lg:px-[35px] lg:py-[52px]">
        <p className="kicker mb-[20px]" data-reveal>
          What we do
        </p>
        <h2
          className="text-[clamp(46px,6.5vw,96px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
          data-reveal
        >
          Complete dental
          <br />
          care under one roof
        </h2>
      </div>

      {/* Service cards */}
      <div
        className="mt-[11px] grid grid-cols-1 gap-[11px] sm:grid-cols-2 lg:grid-cols-3"
        data-reveal-stagger="0.07"
      >
        {SERVICES.map((service) => (
          <div
            key={service.num}
            className="group flex min-h-[240px] flex-col justify-between rounded-[20px] border border-transparent bg-[#fdfdfd] p-6 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-[#e5e3e6] hover:shadow-[0_14px_34px_rgba(5,5,5,0.07)]"
          >
            {/* Number badge - same circle style as the services row */}
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#cfcfcf] text-[14px] text-[#333] transition-colors group-hover:border-[#b40008] group-hover:text-[#b40008]">
              {service.num}
            </span>
            <div>
              <h3 className="text-[27px] font-medium leading-[1.1] tracking-[-0.02em] text-[#111]">
                {service.title}
              </h3>
              <p className="mt-[10px] max-w-[30ch] text-[16px] leading-[1.45] text-[#555]">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
