import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DesignPhilosophySection from "@/components/DesignPhilosophySection";
import ComfortSection from "@/components/ComfortSection";
import ExploreFurnitureSection from "@/components/ExploreFurnitureSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      {/* pt-16 offsets the fixed header height */}
      <div className="pt-16 flex flex-col flex-1">
        <HeroSection />
        <AboutSection />
        <DesignPhilosophySection />
        <ComfortSection />
        <ExploreFurnitureSection />
      </div>
      <Footer />
    </main>
  );
}
