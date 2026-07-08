import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Marquee from "@/components/Marquee";
import SmileGallery from "@/components/SmileGallery";
import About from "@/components/About";
import ImplantSection from "@/components/ImplantSection";
import ServicesGrid from "@/components/ServicesGrid";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PreviewBoot from "@/components/PreviewBoot";

// Dev-only route for visual verification: renders sections (no preloader,
// no smooth scroll) so headless-Chrome screenshots can be compared against
// references. /preview?s=hero|gallery|implant|footer|body
// "body" = the whole page minus the viewport-height hero, so a tall window
// captures every section at true size.
export default async function Preview({
  searchParams,
}: {
  searchParams: Promise<{ s?: string }>;
}) {
  const { s } = await searchParams;
  return (
    <>
      <PreviewBoot />
      <Header />
      <main>
        {(!s || s === "hero") && <Hero />}
        {s === "gallery" && <div className="pt-[95px]"><SmileGallery /></div>}
        {s === "implant" && <div className="pt-[95px]"><ImplantSection /></div>}
        {s === "footer" && <div className="pt-[95px]"><Footer /></div>}
        {s === "body" && (
          <div className="pt-[130px]">
            <StatsBar />
            <Marquee />
            <SmileGallery />
            <About />
            <ImplantSection />
            <ServicesGrid />
            <Team />
            <Testimonials />
            <FAQ />
            <Contact />
            <Footer />
          </div>
        )}
      </main>
    </>
  );
}
