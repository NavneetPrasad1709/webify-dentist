import SmoothScroll from "@/components/SmoothScroll";
import ScrollFX from "@/components/ScrollFX";
import Preloader from "@/components/Preloader";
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

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollFX />
      <Preloader />
      <Header />
      <main id="top">
        <Hero />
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
      </main>
    </SmoothScroll>
  );
}
