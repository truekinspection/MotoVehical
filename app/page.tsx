import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { CtaGetYourReport } from "@/components/cta-get-your-report";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Pricing } from "@/components/pricing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CtaGetYourReport />
        <Features />
        <About />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
