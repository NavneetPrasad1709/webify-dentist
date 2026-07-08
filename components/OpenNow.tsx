"use client";

import { useEffect, useState } from "react";

// Clinic hours in the practice's timezone (America/New_York):
// Mon-Fri 9-18, Sat 9-14, Sun closed.
const HOURS: Record<number, [number, number] | null> = {
  0: null, // Sun
  1: [9, 18],
  2: [9, 18],
  3: [9, 18],
  4: [9, 18],
  5: [9, 18],
  6: [9, 14],
};

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function clinicNow(): { day: number; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = parseInt(
    parts.find((p) => p.type === "hour")?.value ?? "12",
    10,
  );
  return { day: DAY_NAMES.indexOf(weekday), hour };
}

function fmt(hour: number): string {
  if (hour === 12) return "12:00 PM";
  return hour < 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
}

/** Live "Open now / Closed" chip. Renders after mount (no SSR mismatch). */
export default function OpenNow({ dark = false }: { dark?: boolean }) {
  const [label, setLabel] = useState<{ open: boolean; text: string } | null>(
    null,
  );

  useEffect(() => {
    const { day, hour } = clinicNow();
    const today = HOURS[day];
    if (today && hour >= today[0] && hour < today[1]) {
      setLabel({ open: true, text: `Open now · closes ${fmt(today[1])}` });
      return;
    }
    // Find the next open day.
    for (let i = 0; i < 7; i++) {
      const d = (day + i) % 7;
      const h = HOURS[d];
      if (!h) continue;
      if (i === 0 && hour >= h[1]) continue; // today, already closed
      const dayName = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_NAMES[d];
      setLabel({ open: false, text: `Closed · opens ${dayName} ${fmt(h[0])}` });
      return;
    }
  }, []);

  if (!label) return null;

  return (
    <span
      className={`inline-flex min-h-[32px] items-center gap-[9px] rounded-full border px-[14px] py-[6px] text-[14px] font-medium ${
        dark
          ? "border-white/15 text-white/85"
          : "border-[#e0dee1] text-[#1a1a1a]"
      }`}
    >
      <span className="relative flex h-[8px] w-[8px]">
        {label.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22a06b] opacity-60 motion-reduce:hidden" />
        )}
        <span
          className={`relative inline-flex h-[8px] w-[8px] rounded-full ${
            label.open ? "bg-[#22a06b]" : "bg-[#9a9a9a]"
          }`}
        />
      </span>
      {label.text}
    </span>
  );
}
