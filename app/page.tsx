import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BookingOptions from "@/components/BookingOptions";
import Services from "@/components/Services";
import BookingForm from "@/components/BookingForm";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BookingOptions />
      <Services />
      <BookingForm />
      <Footer />
      <MobileActionBar />
    </main>
  );
}
