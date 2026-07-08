const STATS: {
  value: string;
  label: string;
  countTo?: string;
  countSuffix?: string;
  countDecimals?: string;
}[] = [
  { value: "15+", label: "Years of practice", countTo: "15", countSuffix: "+" },
  { value: "12k+", label: "Smiles restored", countTo: "12", countSuffix: "k+" },
  {
    value: "4.9★",
    label: "800+ reviews",
    countTo: "4.9",
    countSuffix: "★",
    countDecimals: "1",
  },
  { value: "24/7", label: "Emergency line" },
];

export default function StatsBar() {
  return (
    <section aria-label="Clinic highlights" className="px-[18px] pb-[11px]">
      <ul
        data-reveal-stagger="0.09"
        className="grid grid-cols-2 gap-[11px] lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <li
            key={stat.label}
            className="flex h-[120px] flex-col justify-center gap-[8px] rounded-[20px] bg-[#f9f8f9] px-5 sm:px-[30px]"
          >
            <span
              data-count-to={stat.countTo}
              data-count-suffix={stat.countSuffix}
              data-count-decimals={stat.countDecimals}
              className="text-[35px] font-medium leading-none tracking-[-0.02em] text-[#050505]"
            >
              {stat.value}
            </span>
            <span className="text-[15px] leading-none text-[#6b6b6b]">
              {stat.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
