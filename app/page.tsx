import { BookingProvider } from "@/components/BookingProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import DailyWashSection from "@/components/DailyWashSection";
import OnDemandSection from "@/components/OnDemandSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CoverageSection from "@/components/CoverageSection";
import BrandShowcase from "@/components/BrandShowcase";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-paper text-foreground">
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <DailyWashSection />
          <OnDemandSection />
          <HowItWorksSection />
          <CoverageSection />
          <BrandShowcase />
          <BookingForm />
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </BookingProvider>
  );
}
