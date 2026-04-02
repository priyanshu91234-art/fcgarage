import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import BeforeAfterSection from '@/components/sections/BeforeAfterSection';
import GalleryPreviewSection from '@/components/sections/GalleryPreviewSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import UrgencyCTASection from '@/components/sections/UrgencyCTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="section-divider" />
      <ServicesSection />
      <div className="section-divider" />
      <BeforeAfterSection />
      <div className="section-divider" />
      <GalleryPreviewSection />
      <div className="section-divider" />
      <WhyUsSection />
      <div className="section-divider" />
      <TestimonialsSection />
      <div className="section-divider" />
      <UrgencyCTASection />
    </>
  );
}
