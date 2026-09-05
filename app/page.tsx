import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import ShopSection from "@/components/ShopSection";
import DownloadSection from "@/components/DownloadSection";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <ShopSection />
      <DownloadSection />
      <FAQ />
    </>
  );
}
