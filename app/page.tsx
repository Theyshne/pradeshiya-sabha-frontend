import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ComplaintActions from "@/components/ComplaintActions";
import CivicImpact from "@/components/CivicImpact";
import HowItWorks from "@/components/HowItWorks";
import MapContact from "@/components/MapContact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ComplaintActions />
      <CivicImpact />
      <HowItWorks />
      <MapContact />
      <Footer />
    </main>
  );
}