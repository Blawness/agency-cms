import CTA from "../components/sections/cta";
import FAQ from "../components/sections/faq";
import Footer from "../components/sections/footer";
import Hero from "../components/sections/hero";
import Services from "../components/sections/services";
import Portfolio from "../components/sections/portfolio";
import Testimonials from "../components/sections/testimonials";
import Navbar from "../components/sections/navbar";
import Stats from "../components/sections/stats";

export default function AgencyHome() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
