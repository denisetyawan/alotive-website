import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { ServicesTeaser } from "@/components/services-teaser";
import { Process } from "@/components/process";
import { Proof } from "@/components/proof";
import { Testimonials } from "@/components/testimonials";
import { WhyUs } from "@/components/why-us";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <ServicesTeaser />
        <Process />
        <Proof />
        <Testimonials />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
