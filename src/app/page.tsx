import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { LogoWall } from "@/components/LogoWall";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Showcase } from "@/components/Showcase";
import { Testimonial } from "@/components/Testimonial";
import { Examples } from "@/components/Examples";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <LogoWall />
        <Features />
        <HowItWorks />
        <Showcase />
        <Testimonial />
        <Examples />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
