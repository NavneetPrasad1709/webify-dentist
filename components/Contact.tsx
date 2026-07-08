"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import OpenNow from "@/components/OpenNow";

const SERVICE_OPTIONS = [
  "Preventive Care",
  "Cosmetic Dentistry",
  "Teeth Whitening",
  "Dental Implants",
  "Orthodontics",
  "Emergency Care",
  "Not sure yet",
];

const INPUT_CLASSES =
  "w-full rounded-[14px] border border-transparent bg-white px-4 py-3.5 text-[16px] text-[#1a1a1a] outline-none transition-colors focus:border-[#050505]";

const LABEL_CLASSES = "text-[14px] text-[#555]";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Client-side only: no network request, just the inline confirmation.
    event.preventDefault();
    setSubmitted(true);
  }

  // Submitting unmounts the focused button; move keyboard focus to the
  // confirmation so it isn't dropped to <body>.
  useEffect(() => {
    if (submitted) confirmationRef.current?.focus();
  }, [submitted]);

  return (
    <section id="contact" className="px-[18px] pb-[11px]">
      <div className="grid grid-cols-1 gap-[11px] lg:grid-cols-2">
        {/* Left - booking form on the grey card */}
        <div className="rounded-[24px] bg-[#e4e2e5] p-7 lg:p-[35px]">
          <p className="kicker" data-reveal>
            Book online
          </p>
          <h2
            data-reveal
            className="mt-4 text-[clamp(46px,5vw,84px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#050505]"
          >
            Ready for your
            <br />
            best smile?
          </h2>

          {/* Live region stays mounted so the confirmation is announced when
              it replaces the form. */}
          <div aria-live="polite">
            {submitted && (
              <div
                ref={confirmationRef}
                tabIndex={-1}
                className="mt-8 rounded-[14px] bg-white px-5 py-6 outline-none"
              >
                <p className="text-[18px] font-medium text-[#050505]">
                  Thanks! We&#39;ll call you within one business hour.
                </p>
              </div>
            )}
          </div>

          {!submitted && (
            <form
              onSubmit={handleSubmit}
              data-reveal
              data-reveal-delay="0.08"
              className="mt-8 flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className={LABEL_CLASSES}>
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className={INPUT_CLASSES}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className={LABEL_CLASSES}>
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="(201) 555-0000"
                    className={INPUT_CLASSES}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-service" className={LABEL_CLASSES}>
                  Service
                </label>
                <select
                  id="contact-service"
                  name="service"
                  defaultValue="Not sure yet"
                  className={INPUT_CLASSES}
                >
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className={LABEL_CLASSES}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us what you need, or ask us anything."
                  className={`${INPUT_CLASSES} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-[52px] items-center justify-center self-start rounded-full bg-[#050505] px-[30px] text-[16px] font-medium text-white transition-transform duration-200 ease-out hover:scale-105"
              >
                Request appointment
              </button>

              <p className="mt-1 text-[14px] leading-relaxed text-[#666]">
                Prefer to talk? Call{" "}
                <a
                  href="tel:+12015550117"
                  className="font-medium hover:underline"
                >
                  (201) 555-0117
                </a>. No insurance? Ask about 0% financing.
              </p>
            </form>
          )}
        </div>

        {/* Right - visit info + emergency cards */}
        <div className="flex flex-col gap-[11px]">
          <div
            data-reveal
            className="flex-1 rounded-[24px] bg-[#f9f8f9] p-7 lg:p-[35px]"
          >
            <h3 className="text-[27px] font-medium tracking-[-0.02em] text-[#111]">
              Visit us
            </h3>
            <div className="mt-3">
              <OpenNow />
            </div>
            <address className="mt-4 text-[16px] not-italic leading-relaxed text-[#1a1a1a]">
              5601 Bergenline Ave
              <br />
              West New York, NJ 07093
            </address>
            <dl className="mt-6 text-[16px] text-[#1a1a1a]">
              <div className="flex items-center justify-between border-t border-[#e4e2e5] py-3">
                <dt className="text-[#555]">Mon to Fri</dt>
                <dd>9:00 AM to 6:00 PM</dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#e4e2e5] py-3">
                <dt className="text-[#555]">Sat</dt>
                <dd>9:00 AM to 2:00 PM</dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#e4e2e5] py-3">
                <dt className="text-[#555]">Sun</dt>
                <dd>Closed</dd>
              </div>
            </dl>
          </div>

          <div
            data-reveal
            data-reveal-delay="0.1"
            className="rounded-[24px] bg-[#141216] p-7 text-white lg:p-[35px]"
          >
            <h3 className="inline-flex items-center gap-[10px] text-[27px] font-medium tracking-[-0.02em]">
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#b40008] shadow-[0_0_10px_2px_rgba(180,0,8,0.55)]"
              />
              Dental emergency?
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-[#cfcfcf]">
              Call us any time. We keep same-day slots open.
            </p>
            <a
              href="tel:+12015550117"
              className="mt-6 inline-flex h-[56px] items-center justify-center rounded-full bg-white px-[30px] text-[18px] font-medium text-[#111] transition-transform duration-200 ease-out hover:scale-105"
            >
              (201) 555-0117
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
