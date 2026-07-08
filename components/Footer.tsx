import OpenNow from "@/components/OpenNow";

const CLINIC_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

const SERVICE_LINKS = [
  "Preventive Care",
  "Cosmetic Dentistry",
  "Teeth Whitening",
  "Dental Implants",
  "Orthodontics",
  "Emergency Care",
];

function SocialIcon({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-200 hover:border-white hover:text-white"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-[6px] overflow-hidden rounded-t-[24px] bg-[#141216] text-white">
      <div className="px-[24px] pt-[64px] lg:px-[39px] lg:pt-[80px]">
        {/* CTA band */}
        <div
          data-reveal
          className="flex flex-col gap-[28px] border-b border-white/10 pb-[52px] lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="inline-flex items-center gap-[10px] text-[16px] text-white/70">
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] rounded-full bg-[#b40008]"
              />
              Ready when you are
            </p>
            <h2 className="mt-[16px] text-[clamp(40px,4.6vw,70px)] font-medium leading-[1.02] tracking-[-0.03em]">
              Your best smile starts
              <br />
              with one visit.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-[16px]">
            <a
              href="#contact"
              className="flex h-[58px] items-center rounded-full bg-white px-[32px] text-[17px] font-medium text-[#111] transition-transform duration-200 ease-out hover:scale-105"
            >
              Book Online
            </a>
            <a
              href="tel:+12015550117"
              className="flex h-[58px] items-center rounded-full border border-white/25 px-[32px] text-[17px] font-medium text-white transition-colors duration-200 hover:border-white"
            >
              (201) 555-0117
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div
          data-reveal-stagger="0.08"
          className="grid grid-cols-1 gap-[40px] py-[52px] sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="text-[26px] font-bold uppercase leading-[0.92] tracking-[-0.01em]">
              Dental
              <br />
              Health
            </p>
            <p className="mt-[8px] text-[12px] leading-none text-white/50">
              quality healthcare
            </p>
            <p className="mt-[20px] max-w-[26ch] text-[15px] leading-relaxed text-white/60">
              Modern, gentle dentistry for the whole family, trusted in West
              New York for over 15 years.
            </p>
            <div className="mt-[20px]">
              <OpenNow dark />
            </div>
            <div className="mt-[22px] flex gap-[10px]">
              <SocialIcon label="Instagram" href="#top">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle
                    cx="17.2"
                    cy="6.8"
                    r="1.1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook" href="#top">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Google reviews" href="#reviews">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4Z" />
                  <path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
                  <path d="M6.4 14a6 6 0 0 1 0-3.8V7.6H3.1a10 10 0 0 0 0 8.9L6.4 14Z" />
                  <path d="M12 6a5.4 5.4 0 0 1 3.8 1.5L18.7 4.6A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.9 5.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <nav aria-label="Clinic">
            <p className="text-[14px] uppercase tracking-[0.08em] text-white/40">
              Clinic
            </p>
            <ul className="mt-[14px]">
              {CLINIC_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-[9px] text-[16px] text-[#b9b7ba] transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className="text-[14px] uppercase tracking-[0.08em] text-white/40">
              Services
            </p>
            <ul className="mt-[14px]">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="block py-[9px] text-[16px] text-[#b9b7ba] transition-colors duration-200 hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[14px] uppercase tracking-[0.08em] text-white/40">
              Contact
            </p>
            <address className="mt-[14px] text-[16px] not-italic leading-relaxed text-[#b9b7ba]">
              5601 Bergenline Ave
              <br />
              West New York, NJ 07093
            </address>
            <p className="mt-[14px]">
              <a
                href="tel:+12015550117"
                className="text-[16px] text-[#b9b7ba] transition-colors duration-200 hover:text-white"
              >
                (201) 555-0117
              </a>
            </p>
            <p className="mt-[6px]">
              <a
                href="mailto:hello@dentalhealth.clinic"
                className="text-[16px] text-[#b9b7ba] transition-colors duration-200 hover:text-white"
              >
                hello@dentalhealth.clinic
              </a>
            </p>
            <p className="mt-[14px] text-[15px] leading-relaxed text-white/50">
              Mon to Fri 9:00 AM to 6:00 PM
              <br />
              Sat 9:00 AM to 2:00 PM, Sun closed
            </p>
          </div>
        </div>
      </div>

      {/* Giant watermark with a slow parallax drift */}
      <div
        className="pointer-events-none select-none overflow-hidden pt-[10px]"
        aria-hidden="true"
      >
        <p
          data-parallax="14"
          className="whitespace-nowrap text-center text-[11.5vw] font-bold uppercase leading-[0.85] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)]"
        >
          Dental Health
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 px-[24px] lg:px-[39px]">
        <div className="flex flex-col gap-[10px] py-[22px] text-[14px] text-[#8a8a8a] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dental Health. All rights reserved.</p>
          <p>Privacy Policy · Terms</p>
          <a
            href="#top"
            className="inline-flex items-center gap-[8px] text-[#b9b7ba] transition-colors duration-200 hover:text-white"
          >
            Back to top
            <svg
              viewBox="0 0 16 16"
              className="h-[13px] w-[13px]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 13V3" />
              <path d="m3.5 7.5 4.5-4.5 4.5 4.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
