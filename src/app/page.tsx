// src/app/page.tsx
import { HeroSection } from '@/components/sections/HeroSection';
import { BrandStorySection, WhyChooseSection, TestimonialsSection, IngredientsSection } from '@/components/sections/BrandSections';
import { ProductsShowcase } from '@/components/sections/ProductsShowcase';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStorySection />
      <ProductsShowcase />
      <WhyChooseSection />
      <IngredientsSection />
      <TestimonialsSection />
      <Footer />
    </>
  );
}
