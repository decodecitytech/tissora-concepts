import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SignatureExperiencesSection } from "@/components/sections/SignatureExperiencesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#111215] text-white">
      <Preloader />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SignatureExperiencesSection />
      <GallerySection />
      <TeamSection />
      <ValuesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
