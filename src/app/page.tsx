import WhatsAppButton from "@/components/WhatsAppButton";
import DoctorsCarousel from "@/components/DoctorsCarousel";
import HeroSection from "@/components/sections/HeroSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InstitutionalSection from "@/components/sections/InstitutionalSection";
import AccreditationsSection from "@/components/sections/AccreditationsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";
import { doctors } from "@/lib/data/home";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Sección Testimonios */}
      <TestimonialsSection />

      {/* Bloque Institucional */}
      <InstitutionalSection />

      {/* Sección Acreditaciones */}
      <AccreditationsSection />

      {/* Sección Servicios */}
      <ServicesSection />

      {/* Sección Gastroenterólogos */}
      <DoctorsCarousel doctors={doctors} />

      {/* CTA Final */}
      <CTASection />

      {/* WhatsApp Button flotante */}
      <WhatsAppButton variant="icon" />
    </div>
  );
}
