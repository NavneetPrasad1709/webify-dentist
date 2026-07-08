import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dental Health | Trusted Dentist in West New York, NJ",
  description:
    "Modern, gentle dentistry in West New York: implants, veneers, whitening, orthodontics and same-day emergency care. Book online or call (201) 555-0117.",
  keywords: [
    "dentist West New York",
    "dental implants NJ",
    "veneers",
    "teeth whitening",
    "emergency dentist",
  ],
  openGraph: {
    title: "Dental Health | Trusted Dentist in West New York, NJ",
    description:
      "Modern, gentle dentistry: implants, veneers, whitening, orthodontics and same-day emergency care.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      {/* suppressHydrationWarning: browser extensions (ColorZilla, Grammarly,
          password managers) inject attributes into <body> before React
          hydrates. This only silences attribute mismatches on the body tag
          itself - children are still fully validated. */}
      <body className="min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
