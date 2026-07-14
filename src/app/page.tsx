import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import PackageDiscovery from "@/components/home/PackageDiscovery";
import AiPromoSection from "@/components/home/AiPromoSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-secondary/30">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PackageDiscovery />
      <AiPromoSection />
      <Footer />
    </main>
  );
}
