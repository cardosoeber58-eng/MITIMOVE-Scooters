import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import About from "@/components/About";
import Products from "@/components/Products";
import Differentials from "@/components/Differentials";
import Testimonials from "@/components/Testimonials";
import CustomersGallery from "@/components/CustomersGallery";
import Locations from "@/components/Locations";
import TrustSection from "@/components/TrustSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SocialProofPopup from "@/components/SocialProofPopup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SocialProof />
      <Differentials />
      <Products />
      <About />
      <Testimonials />
      <CustomersGallery />
      <Locations />
      <TrustSection />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
      <SocialProofPopup />
    </div>
  );
};

export default Index;
