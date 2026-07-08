const DOCTORS: { img: string; name: string; role: string }[] = [
  {
    img: "/images/team-1.jpg",
    name: "Dr. Aman Kapoor, DDS",
    role: "Implant Surgeon",
  },
  {
    img: "/images/team-2.jpg",
    name: "Dr. Maria Hernandez, DMD",
    role: "Cosmetic Dentist",
  },
  {
    img: "/images/team-3.jpg",
    name: "Marcus Bell, RDH",
    role: "Lead Hygienist",
  },
  {
    img: "/images/team-4.jpg",
    name: "Dr. Sofia Greco, DDS",
    role: "Orthodontist",
  },
];

export default function Team() {
  return (
    <section id="team" className="px-[18px] pb-[11px]">
      {/* Header card - white card, kicker + huge two-line headline pattern */}
      <div className="rounded-[24px] bg-[#f9f8f9] px-[24px] py-[44px] lg:px-[35px] lg:py-[52px]">
        <p className="kicker mb-[20px]" data-reveal>
          Meet the team
        </p>
        <h2
          className="text-[clamp(46px,6.5vw,96px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
          data-reveal
        >
          Doctors who
          <br />
          love their work
        </h2>
      </div>

      {/* Doctor cards */}
      <div
        className="mt-[11px] grid grid-cols-1 gap-[11px] sm:grid-cols-2 lg:grid-cols-4"
        data-reveal-stagger="0.09"
      >
        {DOCTORS.map((doctor) => (
          <div key={doctor.img} className="group">
            <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-[#e4e2e5]">
              <img
                src={doctor.img}
                alt={`Portrait of ${doctor.name}, ${doctor.role} at Dental Health`}
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            {/* Name plate */}
            <div className="px-[6px] pb-[6px] pt-[14px]">
              <h3 className="text-[21px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111]">
                {doctor.name}
              </h3>
              <p className="mt-[3px] text-[15px] text-[#6b6b6b]">
                {doctor.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
