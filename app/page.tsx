import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Logos from "@/components/landing/Logos";
import Stats from "@/components/landing/Stats";
import Benefits from "@/components/landing/Benefits";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import DashboardPreview from "@/components/landing/DashboardPreview";
import AIResources from "@/components/landing/AIResources";
import Testimonials from "@/components/landing/Testimonials";
import Comparison from "@/components/landing/Comparison";
import PricingSection from "@/components/landing/PricingSection";
import FAQ from "@/components/landing/FAQ";
import CTAFinal from "@/components/landing/CTAFinal";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="relative bg-surface overflow-x-hidden">
      <Navbar />
      <Hero />
      <Logos />
      <Stats />
      <Benefits />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <AIResources />
      <Testimonials />
      <Comparison />
      <PricingSection />
      <FAQ />
      <CTAFinal />
      <Footer />
    </main>
  );
}
